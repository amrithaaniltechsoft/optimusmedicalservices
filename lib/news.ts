import { fetchAdminJson } from "@/lib/admin-api";

export interface NewsArticleItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  galleryImages: string[];
  excerpt: string;
  paragraphs: string[];
  keyTakeawaysHeading: string;
  keyTakeaways: string[];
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
  gallery_images?: string[] | null;
  excerpt?: string | null;
  paragraphs?: string[] | null;
  key_takeaways_heading?: string | null;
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

function mapApiArticle(item: ApiNewsArticle): NewsArticleItem | null {
  const slug = item.slug?.trim();
  const title = item.title?.trim();
  if (!slug || !title) {
    return null;
  }

  return {
    slug,
    title,
    category: item.category?.trim() || "",
    date: item.date?.trim() || "",
    image: item.image_url?.trim() || "",
    galleryImages: (item.gallery_images ?? [])
      .map((url) => url.trim())
      .filter(Boolean),
    excerpt: item.excerpt?.trim() || "",
    paragraphs: (item.paragraphs ?? []).map((p) => p.trim()).filter(Boolean),
    keyTakeawaysHeading:
      item.key_takeaways_heading?.trim() ||
      "What this means for claims verification",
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
    return [];
  }

  return data.articles
    .map(mapApiArticle)
    .filter((item): item is NewsArticleItem => item !== null);
}

export async function getNewsArticleBySlug(slug: string): Promise<{
  article: NewsArticleItem | null;
  related: NewsArticleItem[];
}> {
  const data = await fetchAdminJson<NewsDetailResponse>(
    `/api/news-events/${encodeURIComponent(slug)}`,
  );

  if (!data) {
    return { article: null, related: [] };
  }

  const article = data.article ? mapApiArticle(data.article) : null;
  const related = (data.related ?? [])
    .map(mapApiArticle)
    .filter((item): item is NewsArticleItem => item !== null);

  return { article, related };
}
