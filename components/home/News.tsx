"use client";

import { motion } from "framer-motion";
import { NewsArticleCard } from "@/components/news/NewsArticleCard";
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

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {displayArticles.map((article, index) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <NewsArticleCard article={article} />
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
