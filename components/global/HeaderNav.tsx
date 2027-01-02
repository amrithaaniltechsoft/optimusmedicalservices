"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, PhoneCall, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { formatShortPhone } from "@/lib/contact-format";

const navigation = [
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "News & Achievements", href: "/news-and-updates" },
  { label: "Clients", href: "/clients" },
  { label: "Contact Us", href: "/contact" },
];

export interface HeaderServiceLink {
  label: string;
  href: string;
}

export function HeaderNav({
  phone,
  phoneHref,
}: {
  phone?: string;
  phoneHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const displayPhone = formatShortPhone(phone);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-optimus-ink/10 bg-[#FBF8F1]/95 px-4 py-2.5 shadow-lg backdrop-blur-xl sm:px-6 sm:py-3 xl:px-7 xl:py-3.5">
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
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="nav-link whitespace-nowrap text-[13px] font-semibold !text-optimus-ink transition hover:!text-optimus-blue xl:text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {displayPhone && phoneHref ? (
            <div className="hidden shrink-0 items-center gap-3 lg:flex xl:gap-5">
              <a
                href={phoneHref}
                aria-label={`Call ${displayPhone}`}
                className="group flex items-center gap-3 rounded-xl border border-optimus-ink/15 bg-white/75 p-1.5 transition hover:border-optimus-ink/30 hover:bg-white xl:px-3 xl:py-1.5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-optimus-green text-white transition-transform duration-200 group-hover:scale-105">
                  <PhoneCall size={15} />
                </span>
                <span className="hidden flex-col whitespace-nowrap leading-tight xl:flex">
                  <span className="text-sm font-semibold text-optimus-ink">
                    {displayPhone}
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] text-optimus-muted">
                    We are online 24/7
                  </span>
                </span>
              </a>
            </div>
          ) : null}

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="relative z-50 flex size-11 items-center justify-center rounded-full bg-optimus-ink/5 text-optimus-ink transition hover:bg-optimus-ink/10 lg:hidden"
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
              className="mx-3 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-optimus-ink/10 bg-[#FBF8F1] shadow-xl sm:mx-6 lg:hidden"
            >
              <div className="flex flex-col px-5 pb-6 pt-2 sm:px-6">
                {navigation.map((item, index) => (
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
                ))}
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
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
