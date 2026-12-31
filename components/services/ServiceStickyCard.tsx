"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { PhoneCall, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ServiceStickyCard({ title }: { title: string }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!modalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !submitting) {
        setModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen, submitting]);

  function openModal() {
    setStatus(null);
    setModalOpen(true);
  }

  function closeModal() {
    if (submitting) {
      return;
    }
    setModalOpen(false);
  }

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
          service: title,
          name,
          phone,
          email,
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
      setPhone("");
      setEmail("");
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

  const modalContent =
    modalOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="verification-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeModal();
              }
            }}
          >
            <div className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-optimus-ink/10 bg-optimus-paper p-5 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-kicker text-base text-optimus-muted">
                    Verification Request
                  </p>
                  <h2
                    id="verification-modal-title"
                    className="font-display mt-1 text-xl font-semibold text-optimus-ink sm:text-2xl"
                  >
                    Request {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={submitting}
                  aria-label="Close popup"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-optimus-ink/15 bg-white text-optimus-ink transition hover:bg-optimus-blue-light disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="modal-service"
                    className="mb-1.5 block text-xs font-semibold text-optimus-muted"
                  >
                    Selected Service
                  </label>
                  <input
                    id="modal-service"
                    name="service"
                    type="text"
                    readOnly
                    value={title}
                    className="w-full rounded-xl border border-optimus-ink/15 bg-optimus-blue-light/50 px-4 py-2.5 text-sm font-semibold text-optimus-ink outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1.5 block text-xs font-semibold text-optimus-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={submitting}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-2.5 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="mb-1.5 block text-xs font-semibold text-optimus-muted"
                    >
                      Phone Number
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      required
                      value={phone}
                      onChange={(event) =>
                        setPhone(event.target.value.replace(/\D/g, ""))
                      }
                      disabled={submitting}
                      placeholder="Enter phone number"
                      className="w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-2.5 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="mb-1.5 block text-xs font-semibold text-optimus-muted"
                    >
                      Email ID
                    </label>
                    <input
                      id="modal-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      disabled={submitting}
                      placeholder="Enter your email ID"
                      className="w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-2.5 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-message"
                    className="mb-1.5 block text-xs font-semibold text-optimus-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    disabled={submitting}
                    placeholder="Tell us about your verification requirements..."
                    className="w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-2.5 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue disabled:opacity-60"
                  />
                </div>

                {status ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      status.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {status.text}
                  </div>
                ) : null}

                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    disabled={submitting}
                    className="w-full"
                  >
                    {submitting ? "Sending..." : "Submit request"}
                  </Button>
                </div>
              </form>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <aside className="min-w-0 lg:col-span-4">
      <div className="rounded-3xl bg-optimus-navy p-6 text-white sm:p-8 lg:sticky lg:top-28 lg:p-6 xl:p-8">
        <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
          Request {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/75">
          Speak directly with our medical investigation desk for fast,
          compliant claim verification across 16+ states.
        </p>

        <div className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-white/80">
            <span>Medical Panel</span>
            <span className="font-semibold text-white">30–35 Doctors</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-white/80">
            <span>Field Network</span>
            <span className="font-semibold text-white">150–200 Investigators</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-white/80">
            <span>Availability</span>
            <span className="font-semibold text-optimus-green">24/7 Support</span>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <Button
            type="button"
            onClick={openModal}
            variant="primary"
            size="md"
            className="w-full"
          >
            Request verification
          </Button>
          <a
            href="tel:07559904333"
            className="flex items-center justify-center gap-2.5 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold !text-white transition hover:bg-white/10"
          >
            <PhoneCall size={16} />
            075599 04333
          </a>
        </div>
      </div>

      {modalContent}
    </aside>
  );
}
