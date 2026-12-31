import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ServiceStickyCard } from "@/components/services/ServiceStickyCard";
import type { NewsArticleItem } from "@/lib/news";

export function NewsDetailContent({
  article,
  relatedArticles,
}: {
  article: NewsArticleItem;
  relatedArticles: NewsArticleItem[];
}) {
  return (
    <>
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 xl:gap-14 xl:px-14">
          <div className="min-w-0 space-y-8 sm:space-y-10 lg:col-span-8">
            {article.image ? (
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="space-y-5">
              {article.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-7 text-optimus-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {article.keyTakeaways.length > 0 && (
              <div className="border-t border-optimus-ink/10 pt-8 sm:pt-10">
                <p className="section-kicker mb-2 text-optimus-muted">
                  Key takeaways
                </p>
                {article.keyTakeawaysHeading ? (
                  <h2 className="font-display text-xl font-semibold text-optimus-ink sm:text-2xl lg:text-3xl">
                    {article.keyTakeawaysHeading}
                  </h2>
                ) : null}
                <ul className="mt-6 space-y-3.5">
                  {article.keyTakeaways.map((item) => (
                    <li key={item} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-optimus-green-light text-optimus-ink">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                      <span className="text-sm leading-6 text-optimus-ink sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <ServiceStickyCard title="Claims Verification" />
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="border-t border-optimus-ink/10 bg-optimus-paper py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
              <div>
                <p className="section-kicker mb-2 text-optimus-muted">
                  Keep reading
                </p>
                <h2 className="font-display text-2xl font-semibold text-optimus-blue sm:text-3xl">
                  More news &amp; updates
                </h2>
              </div>
              <Link
                href="/news-and-updates"
                className="inline-flex items-center gap-2 text-sm font-semibold text-optimus-ink transition hover:gap-3"
              >
                View all articles
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
              {relatedArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/news-and-updates/${other.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-optimus-ink/10 bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-optimus-blue-light">
                    {other.image ? (
                      <Image
                        src={other.image}
                        alt={other.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : null}
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                      <span>{other.category}</span>
                      <span>{other.date}</span>
                    </div>
                    <h3 className="font-display mt-2.5 text-base font-semibold leading-snug text-optimus-ink transition group-hover:text-optimus-blue">
                      {other.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
