import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { services, TRAVEL_FEE } from "@/lib/site";

export function GlamMenu() {
  const [active, setActive] = useState(0);
  return (
    <section id="glam-menu" className="bg-background">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-10 md:py-28">
        <p className="eyebrow">The glam menu</p>
        <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">
          A look for <span className="font-script text-[1.15em] text-violet">every moment.</span>
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="hidden lg:block">
            <div className="sticky top-28 mx-auto w-[82%] -rotate-2 bg-cream p-3 pb-14 shadow-frame transition-transform duration-700 hover:rotate-0">
              <div className="relative aspect-[4/5] overflow-hidden bg-plum">
                {services.map((s, i) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={i === active ? s.alt : ""}
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
                  />
                ))}
                <span className="absolute left-3 top-3 bg-orchid px-3 py-1.5 font-display text-lg text-plum">
                  {services[active]?.number}
                </span>
              </div>
            </div>
          </div>
          <div>
            <ul className="border-t border-foreground/25">
              {services.map((s, i) => (
                <li key={s.id} className="border-b border-foreground/25">
                  <Link
                    to="/book"
                    search={{ service: s.id }}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 overflow-hidden px-3 py-7 md:gap-x-6 md:px-5"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 -z-10 origin-left scale-x-0 bg-lilac transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    />
                    <span className="pt-1 font-display text-sm text-violet">{s.number}</span>
                    <span className="min-w-0 transition-transform duration-500 group-hover:translate-x-2">
                      <span className="eyebrow block text-[0.62rem] text-muted-foreground">
                        {s.eyebrow}
                        {s.note ? ` · ${s.note}` : ""}
                      </span>
                      <span className="mt-1 block font-display text-4xl leading-tight md:text-5xl">{s.name}</span>
                      <span className="mt-2 block max-w-md text-sm leading-relaxed">{s.description}</span>
                      <span className="mt-0 flex max-h-0 items-center gap-2 overflow-hidden text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary opacity-0 transition-all duration-500 group-hover:mt-4 group-hover:max-h-8 group-hover:opacity-100 group-focus-visible:mt-4 group-focus-visible:max-h-8 group-focus-visible:opacity-100">
                        Book this look <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </span>
                    <span className="flex flex-col items-end gap-3">
                      <span className="font-display text-3xl text-primary md:text-4xl">${s.price}</span>
                      <img
                        src={s.image}
                        alt=""
                        loading="lazy"
                        className="h-20 w-16 object-cover object-top lg:hidden"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm">
                <strong className="font-semibold">Travel expense: ${TRAVEL_FEE}</strong> — added separately when
                requested.
              </p>
              <Link to="/services" className="btn-line">
                See the full menu <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
