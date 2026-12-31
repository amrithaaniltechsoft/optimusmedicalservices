"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, PhoneCall, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { formatShortPhone } from "@/lib/contact-format";

const navigation = [
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "News & Events", href: "/news-and-updates" },
  { label: "Customer Reviews", href: "/customer-reviews" },
  { label: "Contact Us", href: "/contact" },
];

export interface HeaderServiceLink {
  label: string;
  href: string;
}

export function HeaderNav({
  phone,
  phoneHref,
  services = [],
}: {
  phone?: string;
  phoneHref?: string;
  services?: HeaderServiceLink[];
}) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const displayPhone = formatShortPhone(phone);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl bg-optimus-ink px-4 py-2.5 shadow-lg backdrop-blur-xl sm:px-6 sm:py-3 xl:px-7 xl:py-3.5">
          <div className="flex items-center gap-6 xl:gap-10">
            <Link
              href="/"
              aria-label="Optimus Medical Services home"
              className="relative z-50 flex shrink-0 items-center"
            >
              <Image
                src="/logo/logo.png"
                alt="Optimus Medical Services"
                width={180}
                height={70}
                preload
                className="h-9 w-auto object-contain sm:h-11 md:h-12"
              />
            </Link>

            <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
              {navigation.map((item) =>
                item.label === "Services" && services.length > 0 ? (
                  <div key={item.label} className="group relative">
                    <Link
                      href={item.href}
                      className="nav-link inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold !text-white transition hover:!text-white/80 xl:text-sm"
                    >
                      {item.label}
                      <ChevronDown
                        size={14}
                        className="transition-transform duration-200 group-hover:rotate-180"
                      />
                    </Link>
                    <div className="pointer-events-none invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                      <div className="w-64 rounded-2xl border border-white/10 bg-optimus-ink p-2 shadow-xl backdrop-blur-2xl">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="block rounded-xl px-3.5 py-2 text-sm font-medium !text-white/85 transition hover:bg-white/10 hover:!text-white"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="nav-link whitespace-nowrap text-[13px] font-semibold !text-white transition hover:!text-white/80 xl:text-sm"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div className="hidden shrink-0 items-center gap-3 lg:flex xl:gap-5">
            {displayPhone && phoneHref ? (
              <a
                href={phoneHref}
                aria-label={`Call ${displayPhone}`}
                className="group flex items-center gap-3 rounded-xl border border-white/15 p-1.5 transition hover:border-white/30 hover:bg-white/10 xl:px-3 xl:py-1.5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-optimus-green text-white transition-transform duration-200 group-hover:scale-105">
                  <PhoneCall size={15} />
                </span>
                <span className="hidden flex-col whitespace-nowrap leading-tight xl:flex">
                  <span className="text-sm font-semibold text-white">
                    {displayPhone}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] text-white/70">
                    We are online 24/7
                  </span>
                </span>
              </a>
            ) : null}

            <Button href="/contact" variant="primary" size="md">
              Get a free quote
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="relative z-50 flex size-11 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mx-3 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-optimus-ink/10 bg-white shadow-xl sm:mx-6 lg:hidden"
            >
              <div className="flex flex-col px-5 pb-6 pt-2 sm:px-6">
                {navigation.map((item, index) =>
                  item.label === "Services" && services.length > 0 ? (
                    <div
                      key={item.label}
                      className="border-b border-optimus-blue-light py-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="text-base font-semibold text-optimus-ink"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          aria-label="Toggle services submenu"
                          aria-expanded={servicesOpen}
                          className="flex size-8 items-center justify-center rounded-lg text-optimus-ink/70 hover:bg-optimus-paper"
                        >
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${
                              servicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {servicesOpen ? (
                        <div className="mt-2 flex flex-col gap-1 border-l-2 border-optimus-blue-light pl-3">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setOpen(false)}
                              className="rounded-lg px-2 py-1.5 text-sm font-medium text-optimus-muted hover:text-optimus-ink"
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <motion.a
                      key={item.label}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="border-b border-optimus-blue-light py-3.5 text-base font-semibold text-optimus-ink"
                    >
                      {item.label}
                    </motion.a>
                  ),
                )}
                {displayPhone && phoneHref ? (
                  <a
                    href={phoneHref}
                    onClick={() => setOpen(false)}
                    className="mt-4 flex items-center gap-3 rounded-xl border border-optimus-ink/10 bg-optimus-paper px-4 py-3 text-sm font-semibold text-optimus-ink"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-optimus-green text-white">
                      <PhoneCall size={15} />
                    </span>
                    <span>{displayPhone} · 24/7 Support</span>
                  </a>
                ) : null}
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  onClick={() => setOpen(false)}
                  className="mt-4 w-full"
                >
                  Get a free quote
                </Button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
