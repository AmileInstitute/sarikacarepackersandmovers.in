import type { Metadata } from "next";
import { AreasServed } from "@/components/home/AreasServed";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { MovingGuide } from "@/components/home/MovingGuide";
import { PopularRoutes } from "@/components/home/PopularRoutes";
import { Pricing } from "@/components/home/Pricing";
import { QuoteSection } from "@/components/home/QuoteSection";
import { ServicesBento } from "@/components/home/ServicesBento";
import { Steps } from "@/components/home/Steps";
import { WhyUs } from "@/components/home/WhyUs";
import { JsonLd } from "@/components/ui/JsonLd";
import { areaZones, faqs, services } from "@/content/home";
import { isLive } from "@/content/pages";
import { businessNode, faqNode, graph, websiteNode } from "@/content/schema";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = graph(
  {
    ...businessNode,
    areaServed: areaZones.flatMap((z) => z.areas.map(([name]) => ({ "@type": "Place", name }))),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Packing and moving services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${s.slug}` },
      })),
    },
  },
  websiteNode,
  faqNode(faqs),
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <WhyUs />
      <PopularRoutes />
      <ServicesBento />
      <Steps />
      <AreasServed
        live={areaZones.flatMap((z) => z.areas.map(([, href]) => href)).filter(isLive)}
        hubHref={isLive("/areas-we-serve") ? "/areas-we-serve" : undefined}
      />
      <Pricing />
      <QuoteSection />
      <Faq />
      <MovingGuide />
      <CtaBanner />
    </>
  );
}
