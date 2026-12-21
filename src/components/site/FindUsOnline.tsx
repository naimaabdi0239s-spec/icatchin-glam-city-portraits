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

/** A tight, vertical, curated-feed strip. The hovered frame widens. */
export function FeedStrip({ count = feedImages.length, className = "" }: { count?: number; className?: string }) {
  const instagram = socials[0]?.href ?? "#";
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {feedImages.slice(0, count).map((img, i) => (
        <a
          key={img.src}
          href={instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`${img.alt} — see more on Instagram`}
          className={`group relative block min-w-0 flex-1 overflow-hidden bg-plum transition-[flex-grow] duration-700 ease-out hover:grow-[2.4] ${i % 2 === 1 ? "mt-6" : "mb-6"}`}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-plum/85 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream transition-transform duration-500 group-hover:translate-y-0">
            View <ArrowUpRight className="h-3 w-3" aria-hidden />
          </span>
        </a>
      ))}
    </div>
  );
}
