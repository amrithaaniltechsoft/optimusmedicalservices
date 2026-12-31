import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";
import { ServiceDetailContent } from "@/components/services/ServiceDetailContent";
import { getServiceDetailBySlug, getServicesList } from "@/lib/services";

export async function generateStaticParams() {
  const services = await getServicesList();
  if (services.length === 0) {
    return [{ slug: "__placeholder__" }];
  }

  return services.map((service) => ({ slug: service.slug }));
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
  if (slug === "__placeholder__") {
    notFound();
  }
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
    <main className="min-h-screen overflow-x-clip">
      <Suspense
        fallback={
          <>
            <section className="min-h-[260px] bg-optimus-navy pb-8 pt-24 sm:min-h-[340px] sm:pb-12 sm:pt-32 lg:min-h-[360px]" />
            <section className="min-h-[700px] bg-white py-14 sm:py-20 lg:py-28" />
          </>
        }
      >
        <ServiceDetailView params={params} />
      </Suspense>
    </main>
  );
}
