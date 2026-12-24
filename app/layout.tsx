import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { businessJsonLd, indexable, pageMeta, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const shoulders = localFont({ src: "./fonts/big-shoulders.woff2", variable: "--font-shoulders", weight: "100 900" });
const manrope = localFont({ src: "./fonts/manrope.woff2", variable: "--font-manrope", weight: "200 800" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMeta("LACED Reno | Precision Haircuts & Modern Barbershop in Reno, NV", site.description, "/"),
  robots: indexable ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${shoulders.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="btn btn-sage fixed left-4 top-4 z-[80] -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
