import type { Metadata } from "next";
import { fetchAdminJson } from "@/lib/admin-api";

interface SeoApiResponse {
  seo?: {
    page_key?: string;
    page_name?: string;
    meta_title?: string | null;
    meta_description?: string | null;
    meta_keywords?: string | null;
    og_title?: string | null;
    og_description?: string | null;
    og_image_url?: string | null;
    canonical_url?: string | null;
    robots?: string | null;
  } | null;
}

export async function getPageMetadata(pageKey: string): Promise<Metadata> {
  const data = await fetchAdminJson<SeoApiResponse>(
    `/api/seo/${encodeURIComponent(pageKey)}`,
  );
  const seo = data?.seo;

  if (!seo) {
    return {};
  }

  const metaTitle = seo.meta_title?.trim();
  const resolvedTitle: Metadata["title"] | undefined = metaTitle
    ? pageKey === "home" || metaTitle.includes("Optimus Medical Services")
      ? { absolute: metaTitle }
      : metaTitle
    : undefined;

  const description = seo.meta_description?.trim() || undefined;

  const parsedKeywords = seo.meta_keywords
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const robotsTokens = (seo.robots || "")
    .toLowerCase()
    .split(",")
    .map((item) => item.trim());
  const robots: Metadata["robots"] | undefined =
    robotsTokens.length > 0 && robotsTokens[0]
      ? {
          index: !robotsTokens.includes("noindex"),
          follow: !robotsTokens.includes("nofollow"),
        }
      : undefined;

  const ogTitle = seo.og_title?.trim() || metaTitle;
  const ogDescription = seo.og_description?.trim() || description;
  const ogImageUrl = seo.og_image_url?.trim();

  return {
    ...(resolvedTitle ? { title: resolvedTitle } : {}),
    ...(description ? { description } : {}),
    ...(parsedKeywords && parsedKeywords.length > 0
      ? { keywords: parsedKeywords }
      : {}),
    ...(seo.canonical_url?.trim()
      ? { alternates: { canonical: seo.canonical_url.trim() } }
      : {}),
    ...(ogTitle || ogDescription || ogImageUrl
      ? {
          openGraph: {
            ...(ogTitle ? { title: ogTitle } : {}),
            ...(ogDescription ? { description: ogDescription } : {}),
            ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
          },
        }
      : {}),
    ...(robots ? { robots } : {}),
  };
}
