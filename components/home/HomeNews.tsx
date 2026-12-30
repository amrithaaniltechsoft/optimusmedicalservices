import { getNewsArticles } from "@/lib/news";
import { News } from "@/components/home/News";

export async function HomeNews() {
  const articles = await getNewsArticles();

  return <News articles={articles.slice(0, 4)} />;
}
