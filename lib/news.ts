import { fetchAdminJson } from "@/lib/admin-api";
import { getNewsBySlug, newsData, type NewsArticle } from "@/data/news";

export interface NewsArticleItem extends NewsArticle {
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaKeywords?: string | null;
}

interface ApiNewsArticle {
  id?: number;
  slug?: string | null;
  title?: string | null;
  category?: string | null;
  date?: string | null;
  image_url?: string | null;
  excerpt?: string | null;
  paragraphs?: string[] | null;
  key_takeaways?: string[] | null;
  meta_title?: string | null;
  meta_description?: string | null;
  meta_keywords?: string | null;
}

interface NewsListResponse {
  articles?: ApiNewsArticle[] | null;
}

interface NewsDetailResponse {
  article?: ApiNewsArticle | null;
  related?: ApiNewsArticle[] | null;
}

const DEFAULT_ARTICLE_IMAGE =
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1100&q=85";

function mapApiArticle(item: ApiNewsArticle): NewsArticleItem | null {
  const slug = item.slug?.trim();
  const title = item.title?.trim();
  if (!slug || !title) {
    return null;
  }

  return {
    slug,
    title,
    category: item.category?.trim() || "Insights",
    date: item.date?.trim() || "",
    image: item.image_url?.trim() || DEFAULT_ARTICLE_IMAGE,
    excerpt: item.excerpt?.trim() || "",
    paragraphs: (item.paragraphs ?? []).map((p) => p.trim()).filter(Boolean),
    keyTakeaways: (item.key_takeaways ?? [])
      .map((k) => k.trim())
      .filter(Boolean),
    metaTitle: item.meta_title?.trim() || null,
    metaDescription: item.meta_description?.trim() || null,
    metaKeywords: item.meta_keywords?.trim() || null,
  };
}

export async function getNewsArticles(): Promise<NewsArticleItem[]> {
  const data = await fetchAdminJson<NewsListResponse>("/api/news-events");
  if (!data?.articles) {
    return newsData;
  }

  const mapped = data.articles
    .map(mapApiArticle)
    .filter((item): item is NewsArticleItem => item !== null);

  return mapped.length > 0 ? mapped : newsData;
}

export async function getNewsArticleBySlug(slug: string): Promise<{
  article: NewsArticleItem | null;
  related: NewsArticleItem[];
}> {
  const data = await fetchAdminJson<NewsDetailResponse>(
    `/api/news-events/${encodeURIComponent(slug)}`,
  );

  if (data) {
    const article = data.article ? mapApiArticle(data.article) : null;
    const related = (data.related ?? [])
      .map(mapApiArticle)
      .filter((item): item is NewsArticleItem => item !== null);

    return { article, related };
  }

  const fallback = getNewsBySlug(slug) ?? null;
  const fallbackRelated = newsData
    .filter((item) => item.slug !== slug)
    .slice(0, 4);

  return {
    article: fallback,
    related: fallbackRelated,
  };
}
