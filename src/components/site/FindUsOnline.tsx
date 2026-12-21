import { ArrowUpRight } from "lucide-react";

import { feedImages, socials } from "@/lib/site";

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn-line">
          {s.label} <ArrowUpRight aria-hidden />
        </a>
      ))}
    </div>
  );
}

type Photo = { src: string; alt: string };

/** A tight row of tall, staggered frames. The hovered frame widens. */
export function PhotoStrip({ images, className = "" }: { images: Photo[]; className?: string }) {
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {images.map((img, i) => (
        <figure
          key={img.src}
          className={`group min-w-0 flex-1 overflow-hidden bg-plum transition-[flex-grow] duration-700 ease-out hover:grow-[2.4] ${i % 2 === 1 ? "mt-6" : "mb-6"}`}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </figure>
      ))}
    </div>
  );
}

/** Edge-to-edge row of feed photos, each linking to Instagram. */
export function FeedRow() {
  const instagram = socials[0]?.href ?? "#";
  return (
    <div className="grid grid-cols-3 md:grid-cols-6">
      {feedImages.map((img) => (
        <a
          key={img.src}
          href={instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`${img.alt} — see more on Instagram`}
          className="group relative block overflow-hidden bg-plum"
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-plum/85 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream transition-transform duration-500 group-hover:translate-y-0">
            View <ArrowUpRight className="h-3 w-3" aria-hidden />
          </span>
        </a>
      ))}
    </div>
  );
}
