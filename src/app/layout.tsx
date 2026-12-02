import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsappFab } from "@/components/layout/WhatsappFab";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { mainNav, searchIndex } from "@/content/nav";
import { site } from "@/content/site";
import "./globals.css";

// Same family as the design reference (design-reference/home-reference-wander.webp).
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Packers and Movers in Mumbai & Navi Mumbai | Sarika Care",
    template: "%s | Sarika Care Packers & Movers",
  },
  description:
    "Sarika Care packers and movers, Roadpali, Kalamboli: home shifting, office relocation, packing, car and bike transport across Mumbai, Navi Mumbai and Thane. Call 80803 45301.",
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    images: [
      {
        url: "/brand/og-logo.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${site.name} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/og-logo.png"],
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Kalamboli, Navi Mumbai, Maharashtra",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={outfit.variable} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal elements only when JS will reveal them. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header mainNav={mainNav} searchIndex={searchIndex} />
        <main id="main">{children}</main>
        <Footer />
        <WhatsappFab />
        <RevealObserver />
      </body>
    </html>
  );
}
