import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { NewsArticleItem } from "@/lib/news";

export function NewsArticleCard({
  article,
  cardClassName = "bg-optimus-paper",
}: {
  article: NewsArticleItem;
  cardClassName?: string;
}) {
  return (
    <Link
      href={`/news-and-updates/${article.slug}`}
      className={`article-card group block overflow-hidden rounded-3xl border border-optimus-ink/10 ${cardClassName}`}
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
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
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
  );
}
