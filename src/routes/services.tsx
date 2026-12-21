import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { faqs, services, TRAVEL_FEE } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — The Glam Menu | iCatchin Glam" },
      {
        name: "description",
        content:
          "Signature $85, Full Glam $120, Bridal $140, Celebration $140 and the Glam Party for five at $500. Travel available for $30.",
      },
      { property: "og:title", content: "Services — The Glam Menu | iCatchin Glam" },
      {
        property: "og:description",
        content:
          "Signature $85, Full Glam $120, Bridal $140, Celebration $140 and the Glam Party for five at $500. Travel available for $30.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services · The glam menu" title="A look for" accent="every moment.">
        <p>
          From polished everyday beauty to your biggest celebration, every look begins with your features and
          your vision.
        </p>
        <Link to="/book" className="btn-line mt-5">
          Not sure? Ask when you book <ArrowUpRight aria-hidden />
        </Link>
      </PageHero>

      <section className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <div
              key={s.id}
              className={
                i < 2 ? "lg:col-span-3" : i === 4 ? "sm:col-span-2 lg:col-span-2" : "lg:col-span-2"
              }
            >
              <ServiceCard service={s} wide={i < 2} />
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-6 border-y border-foreground/25 py-8 md:grid-cols-[auto_1fr_auto] md:gap-10">
          <p className="font-script text-5xl leading-none text-violet">Glam, wherever you are.</p>
          <p className="text-sm leading-relaxed">
            <strong className="font-semibold">Travel expense: ${TRAVEL_FEE}</strong> — added separately when
            requested. Tick the travel box on the appointment form and share your location in the notes.
          </p>
          <Link to="/book" className="btn-glam justify-self-start md:justify-self-end">
            Request an appointment <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </section>

      <section className="bg-lavender">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <p className="eyebrow">Your moment, your way</p>
            <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">
              Bring the mood.
              <span className="block font-script text-[1.15em] text-primary">We’ll make it you.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed">
              Inspiration photos, Pinterest boards and half-formed ideas are always welcome.
            </p>
          </div>
          <Link to="/book" className="btn-glam px-8! py-5!">
            Make it your moment <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1320px] gap-12 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Before you book</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-6xl">
            The little <span className="font-script text-[1.15em] text-violet">details.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Deposits, timing, travel and group appointments, all in one place.
          </p>
        </div>
        <FaqList items={faqs} />
      </section>
    </>
  );
}
