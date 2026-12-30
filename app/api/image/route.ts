import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { getAdminBaseUrl } from "@/lib/admin-api";

type CachedSource = {
  buffer: Buffer;
  contentType: string;
  expiresAt: number;
};

const SOURCE_CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_SOURCE_CACHE_ENTRIES = 24;
const sourceCache = new Map<string, CachedSource>();
const inflightFetches = new Map<string, Promise<CachedSource>>();

function getAllowedHosts(): Set<string> {
  const hosts = new Set([
    "optimusmedicalservices.janamithrasociety.com",
    "images.unsplash.com",
    "localhost",
    "127.0.0.1",
  ]);

  try {
    hosts.add(new URL(getAdminBaseUrl()).hostname.toLowerCase());
  } catch {
    // Ignore invalid env URL
  }

  return hosts;
}

function getCachedSource(key: string): CachedSource | null {
  const entry = sourceCache.get(key);
  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    sourceCache.delete(key);
    return null;
  }

  return entry;
}

function setCachedSource(key: string, value: CachedSource): void {
  if (sourceCache.size >= MAX_SOURCE_CACHE_ENTRIES) {
    const oldestKey = sourceCache.keys().next().value;
    if (oldestKey) {
      sourceCache.delete(oldestKey);
    }
  }

  sourceCache.set(key, value);
}

async function fetchRemoteSource(url: string): Promise<CachedSource> {
  const cached = getCachedSource(url);
  if (cached) {
    return cached;
  }

  const inflight = inflightFetches.get(url);
  if (inflight) {
    return inflight;
  }

  const promise = (async () => {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      throw new Error(`Upstream returned HTTP ${response.status}`);
    }

    const contentType =
      response.headers.get("content-type") || "application/octet-stream";
    const buffer = Buffer.from(await response.arrayBuffer());
    const entry: CachedSource = {
      buffer,
      contentType,
      expiresAt: Date.now() + SOURCE_CACHE_TTL_MS,
    };
    setCachedSource(url, entry);
    return entry;
  })();

  inflightFetches.set(url, promise);
  try {
    return await promise;
  } finally {
    inflightFetches.delete(url);
  }
}

async function loadLocalSource(relativePath: string): Promise<CachedSource> {
  const cleanRelative = relativePath.replace(/^\/+/, "");
  const publicDir = path.resolve(process.cwd(), "public");
  const targetPath = path.resolve(publicDir, cleanRelative);

  if (!targetPath.startsWith(publicDir + path.sep)) {
    throw new Error("Invalid local path");
  }

  const buffer = await readFile(targetPath);
  const ext = path.extname(targetPath).toLowerCase();
  const contentType =
    ext === ".svg"
      ? "image/svg+xml"
      : ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";

  return {
    buffer,
    contentType,
    expiresAt: Date.now() + SOURCE_CACHE_TTL_MS,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawUrl = searchParams.get("url")?.trim() || "";
  const rawWidth = Number(searchParams.get("w") || "1200");
  const rawQuality = Number(searchParams.get("q") || "75");

  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  const width = Math.min(
    3840,
    Math.max(32, Number.isFinite(rawWidth) ? Math.round(rawWidth) : 1200),
  );
  const quality = Math.min(
    100,
    Math.max(30, Number.isFinite(rawQuality) ? Math.round(rawQuality) : 75),
  );

  let source: CachedSource;

  try {
    if (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) {
      source = await loadLocalSource(rawUrl);
    } else {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return NextResponse.json({ error: "Invalid protocol" }, { status: 400 });
      }
      if (!getAllowedHosts().has(parsed.hostname.toLowerCase())) {
        return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
      }
      source = await fetchRemoteSource(parsed.toString());
    }
  } catch (error) {
    console.error("Image source load failed:", rawUrl, error);
    return NextResponse.json(
      { error: "Unable to load source image" },
      { status: 502 },
    );
  }

  const headers = {
    "Cache-Control":
      "public, max-age=2592000, s-maxage=2592000, stale-while-revalidate=86400",
  };

  if (source.contentType.includes("svg")) {
    return new NextResponse(new Uint8Array(source.buffer), {
      headers: {
        ...headers,
        "Content-Type": "image/svg+xml",
      },
    });
  }

  try {
    const optimized = await sharp(source.buffer, { limitInputPixels: false })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

    return new NextResponse(new Uint8Array(optimized), {
      headers: {
        ...headers,
        "Content-Type": "image/webp",
      },
    });
  } catch (error) {
    console.error("Sharp optimization failed, serving original:", rawUrl, error);
    return new NextResponse(new Uint8Array(source.buffer), {
      headers: {
        ...headers,
        "Content-Type": source.contentType,
      },
    });
  }
}
