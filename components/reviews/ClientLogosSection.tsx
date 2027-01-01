import { getClientLogos } from "@/lib/client-logos";
import { ClientLogosGrid } from "@/components/reviews/ClientLogosGrid";

export async function ClientLogosSection() {
  const logos = await getClientLogos();

  if (logos.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-optimus-ink/10 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-optimus-green">
            Trusted by leading insurers &amp; TPAs
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-optimus-ink sm:text-3xl">
            Our Clients
          </h2>
        </div>

        <ClientLogosGrid logos={logos} />
      </div>
    </section>
  );
}
