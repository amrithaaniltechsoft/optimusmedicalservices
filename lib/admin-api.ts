import { cacheLife } from "next/cache";

const REQUEST_TIMEOUT_MS = 15000;
const MAX_ATTEMPTS = 3;
const inflightRequests = new Map<string, Promise<unknown>>();

export function getAdminBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
    /\/$/,
    "",
  );
}

async function fetchWithRetry(url: string): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (response.status >= 500 && attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 250));
        continue;
      }

      return response;
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 250));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error(`Failed to fetch ${url}`);
}

async function fetchAdminJsonStrict<T>(normalizedPath: string): Promise<T | null> {
  "use cache";
  cacheLife({
    stale: 60,
    revalidate: 30,
    expire: 86400,
  });

  const url = `${getAdminBaseUrl()}${normalizedPath}`;
  const existing = inflightRequests.get(url) as Promise<T | null> | undefined;
  if (existing) {
    return existing;
  }

  const requestPromise = (async () => {
    const response = await fetchWithRetry(url);

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`Admin API ${normalizedPath} returned HTTP ${response.status}`);
    }

    return (await response.json()) as T;
  })();

  inflightRequests.set(url, requestPromise);
  try {
    return await requestPromise;
  } finally {
    inflightRequests.delete(url);
  }
}

export async function fetchAdminJson<T>(path: string): Promise<T | null> {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  try {
    return await fetchAdminJsonStrict<T>(normalizedPath);
  } catch (error) {
    console.error(`Admin API request failed for ${normalizedPath}:`, error);
    return null;
  }
}
