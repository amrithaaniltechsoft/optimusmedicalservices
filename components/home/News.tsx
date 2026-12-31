"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { NewsArticleItem } from "@/lib/news";

export function News({ articles }: { articles: NewsArticleItem[] }) {
  const displayArticles = articles.slice(0, 4);

  if (displayArticles.length === 0) {
    return null;
  }

  return (
    <section id="news" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Knowledge and insights"
            title="Latest updates."
          />
          <div className="flex flex-col items-start gap-5 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-optimus-muted">
              Perspectives on medical claims, insurance investigation and the
              evolving healthcare landscape.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {displayArticles.map((article, index) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/news-and-updates/${article.slug}`}
                className="article-card group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-optimus-blue-light">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="article-image object-cover"
                    />
                  ) : null}
                </div>

                <div className="px-1 pt-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-optimus-muted">
                    <span>{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-optimus-ink transition group-hover:text-optimus-muted">
                    {article.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-optimus-ink">
                    Continue reading
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-16">
          <Button href="/news-and-updates" variant="secondary" size="md">
            Read more
          </Button>
        </div>
      </div>
    </section>
  );
}
