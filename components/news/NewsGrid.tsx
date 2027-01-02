import { ScrollParallax } from "@/components/ui/ScrollMotion";
import { NewsArticleCard } from "@/components/news/NewsArticleCard";
import type { NewsArticleItem } from "@/lib/news";

export function NewsGrid({ articles }: { articles: NewsArticleItem[] }) {
  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <ScrollParallax offset={18} className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {articles.map((article) => (
            <NewsArticleCard key={article.slug} article={article} />
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
