import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsDetailHero } from "@/components/news/NewsDetailHero";
import { NewsDetailContent } from "@/components/news/NewsDetailContent";
import { newsData } from "@/data/news";
import { getNewsArticleBySlug } from "@/lib/news";

export function generateStaticParams() {
  return newsData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { article } = await getNewsArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  const keywords = article.metaKeywords
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    title: article.metaTitle || article.title,
    description: article.metaDescription || article.excerpt,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
  };
}

async function NewsDetailView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { article, related } = await getNewsArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <NewsDetailHero
        category={article.category}
        date={article.date}
        title={article.title}
        description={article.excerpt}
      />
      <NewsDetailContent article={article} relatedArticles={related} />
    </>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <>
            <section className="min-h-[340px] bg-optimus-navy pb-14 pt-32 sm:min-h-[380px] sm:pb-16 sm:pt-40" />
            <section className="min-h-[700px] bg-white py-20 sm:py-28" />
          </>
        }
      >
        <NewsDetailView params={params} />
      </Suspense>
    </main>
  );
}
