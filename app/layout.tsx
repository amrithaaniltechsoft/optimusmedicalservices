import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { getAdminBaseUrl } from "@/lib/admin-api";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

export const metadata: Metadata = {
  title: {
    default: "Optimus Medical Services",
    template: "%s | Optimus Medical Services",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102B3F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adminOrigin = (() => {
    try {
      return new URL(getAdminBaseUrl()).origin;
    } catch {
      return null;
    }
  })();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${bricolage.variable} ${cormorant.variable}`}
    >
      <head>
        {adminOrigin ? (
          <>
            <link rel="preconnect" href={adminOrigin} />
            <link rel="dns-prefetch" href={adminOrigin} />
          </>
        ) : null}
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
