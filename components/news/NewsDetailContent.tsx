import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsArticleCard } from "@/components/news/NewsArticleCard";
import { NewsDetailGallery } from "@/components/news/NewsDetailGallery";
import { ServiceStickyCard } from "@/components/services/ServiceStickyCard";
import { hasHtmlTags, sanitizeRichHtml } from "@/lib/sanitize-html";
import type { NewsArticleItem } from "@/lib/news";

export function NewsDetailContent({
  article,
  relatedArticles,
}: {
  article: NewsArticleItem;
  relatedArticles: NewsArticleItem[];
}) {
  const mainImages = [article.image, ...article.galleryImages].filter(
    (src, index, arr) => Boolean(src) && arr.indexOf(src) === index,
  );

  return (
    <>
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10 xl:gap-14 xl:px-14">
          <div className="min-w-0 space-y-8 sm:space-y-10 lg:col-span-8">
            <NewsDetailGallery images={mainImages} title={article.title} />

            {article.excerpt ? (
              hasHtmlTags(article.excerpt) ? (
                <div
                  className="rich-content"
                  dangerouslySetInnerHTML={{
                    __html: sanitizeRichHtml(article.excerpt),
                  }}
                />
              ) : (
                <p className="whitespace-pre-line text-base font-medium leading-7 text-optimus-ink sm:text-lg">
                  {article.excerpt}
                </p>
              )
            ) : null}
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

            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              {relatedArticles.map((other) => (
                <NewsArticleCard
                  key={other.slug}
                  article={other}
                  cardClassName="bg-white"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
