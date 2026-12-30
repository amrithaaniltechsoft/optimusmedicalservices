import { getNewsArticles } from "@/lib/news";
import { NewsGrid } from "@/components/news/NewsGrid";

export async function NewsGridSection() {
  const articles = await getNewsArticles();

  if (articles.length === 0) {
    return null;
  }

  return <NewsGrid articles={articles} />;
}
