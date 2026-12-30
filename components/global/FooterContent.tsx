"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { DEFAULT_CONTACT_DETAILS, formatShortPhone } from "@/lib/contact";

export function FooterContent({
  phone = DEFAULT_CONTACT_DETAILS.phone,
  phoneHref = DEFAULT_CONTACT_DETAILS.phoneHref,
  email = DEFAULT_CONTACT_DETAILS.email,
  address = DEFAULT_CONTACT_DETAILS.address,
  year = 2026,
}: {
  phone?: string;
  phoneHref?: string;
  email?: string;
  address?: string;
  year?: number;
}) {
  const displayPhone = formatShortPhone(phone);

  return (
    <footer className="relative overflow-hidden bg-gray-100 text-optimus-ink">
      <div className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-optimus-green/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Optimus home" className="inline-block">
              <Image
                src="/logo/logo.png"
                alt="Optimus Medical Services"
                width={180}
                height={70}
                className="h-18 w-auto object-contain"
              />
            </Link>

            <h3 className="font-display mt-7 text-lg font-semibold text-optimus-ink">
              Want to know more?
            </h3>
            <p className="mt-1.5 text-md leading-6 text-optimus-ink">
              Connect with our team for claims verification &amp; insights.
            </p>

            <div className="mt-6">
              <Button href="/contact" variant="secondary" size="md">
                Get a free quote
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Services
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><Link href="/services/cashless-and-reimbursement-claims" className="transition hover:text-optimus-ink">Insurance Claim</Link></li>
              <li><Link href="/services/retail-policy" className="transition hover:text-optimus-ink">Retail Policy</Link></li>
              <li><Link href="/services/group-policy" className="transition hover:text-optimus-ink">Group Policy</Link></li>
              <li><Link href="/services/sme-verification" className="transition hover:text-optimus-ink">SME Verification</Link></li>
              <li><Link href="/services" className="transition hover:text-optimus-ink">All Services</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              About
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><Link href="/about-us" className="transition hover:text-optimus-ink">About Us</Link></li>
              <li><Link href="/about-us#about" className="transition hover:text-optimus-ink">Our Story</Link></li>
              <li><Link href="/customer-reviews" className="transition hover:text-optimus-ink">Customer Reviews</Link></li>
              <li><Link href="/services" className="transition hover:text-optimus-ink">Our Expertise</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Insights
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li><Link href="/news-and-updates" className="transition hover:text-optimus-ink">News &amp; Events</Link></li>
              <li><Link href="/contact" className="transition hover:text-optimus-ink">Claims Guide</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display mb-5 text-base font-semibold text-optimus-ink/60">
              Engage
            </h3>
            <ul className="space-y-3.5 text-md font-bold text-optimus-ink">
              <li>
                <a href={phoneHref} className="transition hover:text-optimus-ink">
                  {displayPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="break-all transition hover:text-optimus-ink">
                  {email}
                </a>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-optimus-ink">
                  Contact Us
                </Link>
              </li>
              <li className="text-md leading-5 text-optimus-ink">
                {address}
              </li>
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

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-optimus-ink/10 pt-7 text-sm text-optimus-ink/85 md:flex-row md:items-center">
          <p>
            © {year} Optimus Medical Services | All Rights Reserved.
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
