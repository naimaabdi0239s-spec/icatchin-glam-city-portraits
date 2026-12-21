import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Service } from "@/lib/site";

export function ServiceCard({ service, wide }: { service: Service; wide?: boolean }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to="/book"
        search={{ service: service.id }}
        aria-label={`Book ${service.name}`}
        className={`relative block overflow-hidden bg-plum ${wide ? "aspect-[4/5] sm:aspect-[5/4]" : "aspect-[4/5]"}`}
      >
        <img
          src={service.image}
          alt={service.alt}
          loading={wide ? "eager" : "lazy"}
          style={{ objectPosition: service.focus }}
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-plum/80 via-plum/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 bg-orchid px-3 py-1.5 font-display text-lg text-plum transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
          {service.number}
        </span>
        <span
          aria-hidden
          className="absolute bottom-5 left-5 translate-y-4 font-script text-4xl text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-5xl"
        >
          {service.eyebrow}
        </span>
        <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center bg-cream text-plum transition-all duration-500 group-hover:h-14 group-hover:w-14 group-hover:bg-orchid">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow text-[0.62rem] text-muted-foreground">{service.eyebrow}</p>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-b border-border pb-3 transition-colors duration-500 group-hover:border-violet">
          <h3 className={`font-display leading-none ${wide ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}`}>
            {service.name}
          </h3>
          <p className="shrink-0 text-right font-display text-2xl text-violet">
            ${service.price}
            {service.note && (
              <span className="block font-sans text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {service.note}
              </span>
            )}
          </p>
        </div>
        <p className="mt-3 max-w-md flex-1 text-sm leading-relaxed">{service.description}</p>
        <Link to="/book" search={{ service: service.id }} className="btn-line mt-5 self-start">
          Book this look <ArrowUpRight aria-hidden />
        </Link>
      </div>
    </article>
  );
}
