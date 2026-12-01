import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Camera, ChevronRight, Play } from "lucide-react";
import { GalleryVideos } from "@/components/gallery/GalleryVideos";
import { GalleryWall } from "@/components/gallery/GalleryWall";
import { CtaBanner } from "@/components/home/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { WhatsappIcon } from "@/components/ui/icons";
import { gallery, galleryCategories, galleryPhotos, galleryVideos, isoDuration } from "@/content/gallery";
import { breadcrumbNode, businessId, businessNode, graph, websiteId } from "@/content/schema";
import { site, whatsappLink } from "@/content/site";

const { slug } = gallery;

export const metadata: Metadata = {
  title: { absolute: gallery.metaTitle },
  description: gallery.description,
  alternates: { canonical: slug },
  openGraph: {
    url: slug,
    title: gallery.metaTitle,
    description: gallery.description,
    images: galleryPhotos.slice(0, 1).map((p) => ({ url: p.image.src, width: p.image.width, height: p.image.height, alt: p.alt })),
  },
};

const jsonLd = graph(
  {
    "@type": "ImageGallery",
    "@id": `${site.url}${slug}#webpage`,
    url: `${site.url}${slug}`,
    name: gallery.h1,
    description: gallery.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    associatedMedia: [
      ...galleryVideos.map((v) => ({
        "@type": "VideoObject",
        "@id": `${site.url}${slug}#video-${v.id}`,
        name: v.title,
        description: v.caption,
        thumbnailUrl: `${site.url}${v.poster.src}`,
        contentUrl: `${site.url}${v.src}`,
        uploadDate: `${v.uploaded}T00:00:00+05:30`,
        duration: isoDuration(v.duration),
        width: v.poster.width,
        height: v.poster.height,
        creator: { "@id": businessId },
        copyrightHolder: { "@id": businessId },
      })),
      ...galleryPhotos.map((p) => ({
        "@type": "ImageObject",
        contentUrl: `${site.url}${p.image.src}`,
        name: p.title,
        caption: p.caption,
        description: p.alt,
        width: p.image.width,
        height: p.image.height,
        creator: { "@id": businessId },
        copyrightHolder: { "@id": businessId },
      })),
    ],
  },
  businessNode,
  breadcrumbNode([{ name: "Gallery", href: slug }]),
);

/** Up to three photos fanned out on the right of the hero bar. */
const fan = galleryPhotos.slice(0, 3);
const fanStyle = [
  "-rotate-[7deg] translate-x-3",
  "rotate-[5deg] -translate-x-3 translate-y-2",
  "-rotate-[2deg] -translate-x-8 -translate-y-1",
];

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero: a wide, low "bar" as wide as the home hero */}
      <section aria-labelledby="page-title" className="px-2.5 pt-1">
        <div className="relative isolate overflow-clip rounded-[22px] bg-ink text-white md:rounded-[28px]">
          <div aria-hidden className="choc-grid absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -right-32 -top-40 -z-10 size-[28rem] rounded-full bg-white/[0.07] blur-3xl" />
          <div aria-hidden className="absolute -bottom-48 left-[30%] -z-10 size-[24rem] rounded-full bg-accent/[0.07] blur-3xl" />

          <div className="mx-auto flex max-w-[1680px] flex-col gap-8 px-6 py-9 sm:px-10 md:flex-row md:items-center md:justify-between md:py-11 lg:px-16 xl:py-12">
            <div className="min-w-0">
              <nav aria-label="Breadcrumb" className="hero-fade" style={{ ["--d" as string]: "100ms" }}>
                <ol className="flex items-center gap-1 text-[13px] text-white/50">
                  <li className="flex items-center gap-1">
                    <Link href="/" className="transition-colors hover:text-white">
                      Home
                    </Link>
                    <ChevronRight className="size-3.5" />
                  </li>
                  <li>
                    <span aria-current="page" className="text-white/80">
                      Gallery
                    </span>
                  </li>
                </ol>
              </nav>
              <p className="eyebrow hero-fade mt-6 text-white/60" style={{ ["--d" as string]: "180ms" }}>
                {gallery.eyebrow}
              </p>
              <h1
                id="page-title"
                className="hero-fade mt-3 text-[clamp(2rem,1.3rem+2.4vw,3.375rem)] font-medium leading-[1.05] tracking-[-0.025em]"
                style={{ ["--d" as string]: "260ms" }}
              >
                {gallery.h1}
              </h1>
              <p
                className="hero-fade mt-4 max-w-[40rem] text-[15.5px] leading-relaxed text-white/70"
                style={{ ["--d" as string]: "340ms" }}
              >
                {gallery.intro}
              </p>
            </div>

            {/* Photo fan + jump link */}
            <a
              href="#wall"
              className="hero-fade group flex shrink-0 items-center gap-5 self-start md:self-center"
              style={{ ["--d" as string]: "460ms" }}
            >
              <span aria-hidden className="hidden items-center sm:flex">
                {fan.map((p, i) => (
                  <span
                    key={p.id}
                    className={`relative block h-[118px] w-[92px] overflow-clip rounded-[16px] border-[3px] border-white/90 bg-white/10 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)] transition-transform duration-700 ease-out-expo group-hover:rotate-0 lg:h-[136px] lg:w-[106px] ${fanStyle[i]}`}
                  >
                    <Image src={p.image} alt="" fill sizes="110px" placeholder="blur" className="object-cover" />
                  </span>
                ))}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="glass-dark inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
                  <Camera className="size-3.5" /> {galleryPhotos.length} photos
                  <span aria-hidden className="mx-0.5 h-3 w-px bg-white/30" />
                  <Play className="size-3 fill-current" /> {galleryVideos.length} videos
                </span>
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
                  See the wall
                  <ArrowDown className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-y-1" />
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* The wall */}
      <section id="wall" aria-labelledby="wall-title" className="wrap scroll-mt-28 pb-12 pt-16 md:pb-16 md:pt-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p data-reveal className="eyebrow">
              The wall
            </p>
            <h2 id="wall-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3 max-w-[32rem]">
              Straight From the Job, Not a Photo Shoot
            </h2>
            <p data-reveal style={{ ["--d" as string]: "140ms" }} className="mt-3 max-w-[34rem] text-[15px] leading-relaxed">
              Tap any photo to see it larger, with a note on how it was packed.
            </p>
          </div>
        </div>
        <div data-reveal="fade" style={{ ["--d" as string]: "200ms" }} className="mt-8">
          <GalleryWall photos={galleryPhotos} categories={galleryCategories} />
        </div>
      </section>

      {/* Videos */}
      <section id="videos" aria-labelledby="videos-title" className="wrap scroll-mt-28 pb-16 md:pb-24">
        <div className="flex flex-col justify-between gap-4 border-t border-line pt-14 md:pt-20 lg:flex-row lg:items-end">
          <div>
            <p data-reveal className="eyebrow">
              {gallery.videos.eyebrow}
            </p>
            <h2 id="videos-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3 max-w-[32rem]">
              {gallery.videos.title}
            </h2>
            <p data-reveal style={{ ["--d" as string]: "140ms" }} className="mt-3 max-w-[34rem] text-[15px] leading-relaxed">
              {gallery.videos.intro}
            </p>
          </div>
        </div>
        <div className="mt-8 md:mt-10">
          <GalleryVideos videos={galleryVideos} />
        </div>

        {/* Invite: customers' own photos and videos */}
        <div
          data-reveal
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-line p-6 sm:flex-row sm:items-center md:mt-16 md:px-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-panel text-ink">
              <Camera className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-medium text-heading">New photos and videos go up after our moves.</p>
              <p className="mt-1 text-[14px] leading-relaxed">
                Moved with Sarika Care? Send us your photos or clips on WhatsApp and we may add them here, with your
                permission.
              </p>
            </div>
          </div>
          <a
            href={whatsappLink("Hi Sarika Care, I have photos from my move with you.")}
            target="_blank"
            rel="noopener"
            className="btn btn-line shrink-0"
          >
            <WhatsappIcon className="size-4" /> Send photos
          </a>
        </div>
      </section>

      {/* How the bikes were packed */}
      <section aria-labelledby="layers-title" className="shell pb-20 md:pb-28">
        <div className="relative isolate overflow-clip rounded-[22px] bg-panel px-6 py-14 md:rounded-[28px] md:px-12 md:py-20">
          <div aria-hidden className="absolute -left-24 -top-32 -z-10 size-[26rem] rounded-full bg-white/80 blur-3xl" />
          <div className="mx-auto grid max-w-[1104px] gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p data-reveal className="eyebrow">
                {gallery.layers.eyebrow}
              </p>
              <h2 id="layers-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="h-section mt-3">
                {gallery.layers.title}
              </h2>
              <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-4 max-w-[30rem] text-[15.5px] leading-relaxed">
                {gallery.layers.intro}
              </p>
              <Link
                data-reveal
                style={{ ["--d" as string]: "240ms" }}
                href="/bike-transport-services"
                className="link-arrow mt-6 text-sm"
              >
                How our bike transport works <ArrowRight className="size-4" />
              </Link>
            </div>

            <ol className="grid gap-3 sm:grid-cols-2">
              {gallery.layers.steps.map((s, i) => (
                <li
                  key={s.title}
                  data-reveal
                  style={{ ["--d" as string]: `${i * 110}ms` }}
                  className="card-lift group rounded-[20px] bg-white p-6"
                >
                  <span className="bracket size-12! text-[15px] font-medium tabular-nums">0{i + 1}</span>
                  <h3 className="mt-5 text-[17px] font-medium text-heading">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBanner quoteHref="/contact-us#quote" />
    </>
  );
}
