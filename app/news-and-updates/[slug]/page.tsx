import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsDetailHero } from "@/components/news/NewsDetailHero";
import { NewsDetailContent } from "@/components/news/NewsDetailContent";
import { getNewsArticleBySlug } from "@/lib/news";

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
    <main className="min-h-screen overflow-x-clip">
      <Suspense
        fallback={
          <>
            <section className="min-h-[280px] bg-optimus-navy pb-10 pt-24 sm:min-h-[360px] sm:pb-16 sm:pt-40 lg:min-h-[380px]" />
            <section className="min-h-[700px] bg-white py-14 sm:py-20 lg:py-28" />
          </>
        }
      >
        <NewsDetailView params={params} />
      </Suspense>
    </main>
  );
}
