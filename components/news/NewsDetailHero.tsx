import { hasHtmlTags, sanitizeRichHtml } from "@/lib/sanitize-html";

export function NewsDetailHero({
  category,
  date,
  title,
  description,
}: {
  category: string;
  date: string;
  title: string;
  description?: string;
}) {
  const hasHtml = description ? hasHtmlTags(description) : false;

  return (
    <section className="relative flex min-h-[280px] items-center overflow-hidden bg-optimus-navy pb-10 pt-24 text-white sm:min-h-[360px] sm:pb-16 sm:pt-40 lg:min-h-[380px]">
      <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-[440px] rounded-full bg-optimus-blue/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-80 w-[480px] rounded-full bg-optimus-green/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -top-32 size-[460px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -left-24 -bottom-24 size-[320px] rounded-full border border-white/10" />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
      >
        <defs>
          <pattern id="news-hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#news-hero-grid)" />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 xl:px-14">
        <div className="mx-auto max-w-3xl text-center">
          {[category, date].filter(Boolean).length > 0 ? (
            <span className="inline-flex flex-wrap items-center justify-center text-xs font-medium tracking-wide text-white/90">
              {[category, date].filter(Boolean).join(" · ")}
            </span>
          ) : null}
          <h1 className="font-display mt-4 text-balance text-2xl font-semibold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description ? (
            hasHtml ? (
              <div
                className="rich-excerpt mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/80 sm:mt-5 sm:text-base [&_h1]:mt-4 [&_h1]:mb-2 [&_h1]:font-display [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:text-white sm:[&_h1]:text-4xl [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white sm:[&_h2]:text-3xl [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-white sm:[&_h3]:text-2xl [&_h4]:mt-3 [&_h4]:mb-1 [&_h4]:font-display [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-white"
                dangerouslySetInnerHTML={{
                  __html: sanitizeRichHtml(description),
                }}
              />
            ) : (
              <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80 sm:mt-5 sm:text-base">
                {description}
              </p>
            )
          ) : null}
        </div>
      </div>
    </section>
  );
}
