import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollParallax } from "@/components/ui/ScrollMotion";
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
            <Link
              key={article.slug}
              href={`/news-and-updates/${article.slug}`}
              className="article-card group block overflow-hidden rounded-3xl border border-optimus-ink/10 bg-optimus-paper"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-optimus-ink/10 bg-white p-3">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                  />
                ) : null}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                  <span>{article.category}</span>
                  <span>{article.date}</span>
                </div>
                <h3 className="font-display mt-2.5 text-base font-semibold leading-snug text-optimus-ink transition group-hover:text-optimus-blue">
                  {article.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-optimus-ink">
                  Read article
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </ScrollParallax>
      </div>
    </section>
  );
}
