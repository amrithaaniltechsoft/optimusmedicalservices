import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { servicesData } from "@/data/services";
import { getServiceDetailBySlug } from "@/lib/services";

export function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { service } = await getServiceDetailBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  const keywords = service.metaKeywords
    ?.split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.shortDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
  };
}

async function ServiceDetailView({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { service, related } = await getServiceDetailBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceDetailHero
        number={service.number}
        title={service.title}
        description={service.shortDescription}
      />
      <ServiceDetailContent service={service} relatedServices={related} />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen overflow-hidden">
      <Suspense
        fallback={
          <>
            <section className="min-h-[320px] bg-optimus-navy pb-10 pt-28 sm:min-h-[360px] sm:pb-12 sm:pt-32" />
            <section className="min-h-[700px] bg-white py-20 sm:py-28" />
          </>
        }
      >
        <ServiceDetailView params={params} />
      </Suspense>
    </main>
  );
}
