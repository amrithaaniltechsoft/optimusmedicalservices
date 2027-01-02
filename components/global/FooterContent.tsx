"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { formatShortPhone } from "@/lib/contact-format";
import type { HeaderServiceLink } from "@/components/global/HeaderNav";

export function FooterContent({
  phone,
  phoneHref,
  phone2,
  phone2Href,
  email,
  address,
  services = [],
  year,
}: {
  phone?: string;
  phoneHref?: string;
  phone2?: string;
  phone2Href?: string;
  email?: string;
  address?: string;
  services?: HeaderServiceLink[];
  year?: number;
}) {
  const displayPhone = formatShortPhone(phone);
  const displayPhone2 = formatShortPhone(phone2);

  return (
    <footer className="relative overflow-hidden bg-gray-100 text-optimus-ink">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-optimus-green/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-12 xl:col-span-4">
            <Link href="/" aria-label="Optimus home" className="inline-block">
              <Image
                src="/logo/logo.png"
                alt="Optimus Medical Services"
                width={180}
                height={70}
                className="h-14 w-auto object-contain sm:h-18"
              />
            </Link>

            <h3 className="font-display mt-7 text-lg font-semibold text-optimus-ink">
              Want to know more?
            </h3>
            <p className="mt-1.5 text-md leading-6 text-optimus-ink">
              Connect with our team for claims verification &amp; insights.
            </p>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Services
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              {services.slice(0, 3).map((service) => (
                <li key={`${service.label}-${service.href}`}>
                  <Link href={service.href} className="transition hover:text-optimus-ink">
                    {service.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="transition hover:text-optimus-ink">
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              About
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><Link href="/about-us" className="transition hover:text-optimus-ink">About Us</Link></li>
              <li><Link href="/clients" className="transition hover:text-optimus-ink">Clients</Link></li>
              <li><Link href="/services" className="transition hover:text-optimus-ink">Our Expertise</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Insights
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><Link href="/news-and-updates" className="transition hover:text-optimus-ink">News &amp; Achievements</Link></li>
              <li><Link href="/contact" className="transition hover:text-optimus-ink">Claims Guide</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 xl:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Engage
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              {displayPhone && phoneHref ? (
                <li>
                  <a href={phoneHref} className="transition hover:text-optimus-ink">
                    {displayPhone}
                  </a>
                </li>
              ) : null}
              {displayPhone2 ? (
                <li>
                  {phone2Href ? (
                    <a href={phone2Href} className="transition hover:text-optimus-ink">
                      {displayPhone2}
                    </a>
                  ) : (
                    <span>{displayPhone2}</span>
                  )}
                </li>
              ) : null}
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="break-all transition hover:text-optimus-ink">
                    {email}
                  </a>
                </li>
              ) : null}
              <li>
                <Link href="/contact" className="transition hover:text-optimus-ink">
                  Contact Us
                </Link>
              </li>
              {address ? (
                <li className="text-md leading-5 text-optimus-ink">
                  {address}
                </li>
              ) : null}
            </ul>

            <div className="mt-7 flex items-center gap-4">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Social, index) => (
                <Link
                  key={index}
                  href="/contact"
                  aria-label={["Facebook", "Instagram", "LinkedIn"][index]}
                  className="text-optimus-ink/85 transition hover:text-optimus-ink"
                >
                  <Social size={24} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-optimus-ink/10 pt-7 text-sm text-optimus-ink/85 sm:mt-16 md:flex-row md:items-center">
          <p>
            © {year ? `${year} ` : ""}Optimus Medical Services | All Rights Reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <a
              href="https://www.techsoftweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-normal transition-colors hover:underline underline-offset-4"
            >
              Web Design Company Techsoft
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
