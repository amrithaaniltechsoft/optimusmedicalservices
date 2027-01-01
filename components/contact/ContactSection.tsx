"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ContactDetailsData } from "@/lib/contact";

export function ContactSection({
  details,
}: {
  details: ContactDetailsData | null;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to send your enquiry right now. Please try again later.",
        });
        return;
      }

      setStatus({
        type: "success",
        text:
          data.message ||
          "Thank you for your message. Our team will get back to you shortly.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <>
      {details ? (
        <section className="bg-optimus-paper py-14 sm:py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:px-10 xl:px-14">
            <div
              className={`min-w-0 flex flex-col justify-between rounded-3xl bg-optimus-blue p-6 text-white sm:p-10 lg:p-8 xl:p-10 ${
                details.officeImageSrc ? "lg:col-span-6" : "lg:col-span-12"
              }`}
            >
              <div>
                {details.eyebrow && (
                  <p className="section-kicker mb-2 !text-white/80">
                    {details.eyebrow}
                  </p>
                )}
                {details.heading && (
                  <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    {details.heading}
                  </h2>
                )}
                {details.description && (
                  <p className="mt-3 text-sm leading-6 text-white/80">
                    {details.description}
                  </p>
                )}

                <div className="mt-8 space-y-6">
                  {details.address && (
                    <div className="flex items-start gap-4">
                      <MapPin className="mt-1 shrink-0 text-white" size={20} />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          Office Address
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-white/80">
                          {details.address}
                        </p>
                      </div>
                    </div>
                  )}

                  {(details.phone || details.phone2) && (
                    <div className="flex items-start gap-4">
                      <Phone className="mt-1 shrink-0 text-white" size={20} />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          Phone
                        </h3>
                        {details.phone && (
                          <a
                            href={details.phoneHref || "#"}
                            className="mt-1 block break-words text-sm !text-white/80 transition hover:!text-white"
                          >
                            {details.phone}
                          </a>
                        )}
                        {details.phone2 && (
                          <a
                            href={details.phone2Href || "#"}
                            className="mt-1 block break-words text-sm !text-white/80 transition hover:!text-white"
                          >
                            {details.phone2}
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {details.email && (
                    <div className="flex items-start gap-4">
                      <Mail className="mt-1 shrink-0 text-white" size={20} />
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-white">
                          Enquiries
                        </h3>
                        <p className="mt-1 break-all text-sm text-white/80">
                          {details.email}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {details.officeImageSrc ? (
              <div className="relative min-h-[240px] overflow-hidden rounded-3xl sm:min-h-[320px] lg:col-span-6">
                <Image
                  src={details.officeImageSrc}
                  alt={details.officeImageAlt || details.heading}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:items-stretch lg:px-10 xl:px-14">
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl sm:min-h-[320px] lg:col-span-5">
            <Image
              src="/contact/contact-team.jpg"
              alt="Connect with Optimus investigation team"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="min-w-0 rounded-3xl border border-optimus-ink/10 bg-optimus-paper p-5 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <h3 className="font-display text-xl font-semibold text-optimus-ink sm:text-2xl">
              Send us a message
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="relative">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  disabled={submitting}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                />
                <label
                  htmlFor="contact-name"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={submitting}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                />
                <label
                  htmlFor="contact-email"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Work Email
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={phone}
                  onChange={(event) =>
                    setPhone(event.target.value.replace(/\D/g, ""))
                  }
                  disabled={submitting}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                />
                <label
                  htmlFor="contact-phone"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Phone Number
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  disabled={submitting}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                />
                <label
                  htmlFor="contact-message"
                  className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Tell us about your verification requirements...
                </label>
              </div>
            </div>
            {status ? (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {status.text}
              </div>
            ) : null}
            <div className="mt-6">
              <Button
                type="submit"
                variant="secondary"
                size="md"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? "Sending..." : "Submit enquiry"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
