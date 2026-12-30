import { cacheLife } from "next/cache";

export function getAdminBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(
    /\/$/,
    "",
  );
}

export async function fetchAdminJson<T>(path: string): Promise<T | null> {
  "use cache";
  cacheLife("minutes");

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  try {
    const response = await fetch(`${getAdminBaseUrl()}${normalizedPath}`, {
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}
