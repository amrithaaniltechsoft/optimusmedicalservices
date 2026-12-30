import { getNewsArticles } from "@/lib/news";
import { NewsGrid } from "@/components/news/NewsGrid";

export async function NewsGridSection() {
  const articles = await getNewsArticles();

  return <NewsGrid articles={articles} />;
}
