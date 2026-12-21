import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Star } from "lucide-react";

import { PageHero } from "@/components/site/PageHero";
import { testimonials } from "@/lib/site";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Love from the Chair | iCatchin Glam" },
      {
        name: "description",
        content: "Fan mail and client notes from the iCatchin Glam chair.",
      },
      { property: "og:title", content: "Reviews — Love from the Chair | iCatchin Glam" },
      { property: "og:description", content: "Fan mail and client notes from the iCatchin Glam chair." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Fan mail · Client notes" title="Love from" accent="the chair.">
        <p>
          The best part of every look is the moment you see yourself. These are the little notes that followed.
        </p>
      </PageHero>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1320px] items-center justify-center gap-6 px-6 py-8">
          <p className="font-display text-6xl leading-none">5.0</p>
          <div>
            <p className="flex gap-1 text-orchid" aria-label="Five out of five stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
              ))}
            </p>
            <p className="mt-2 text-sm">Made with care. Worn with confidence.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-16 md:px-10 md:py-24">
        <ul className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <li key={i}>
              <figure
                className={`group flex h-full flex-col border border-border p-7 transition-all duration-500 hover:-translate-y-1 hover:border-violet hover:shadow-frame md:p-9 ${i % 2 === 1 ? "bg-lilac" : "bg-card"}`}
              >
                <p className="eyebrow text-[0.6rem] text-violet">{t.catch}</p>
                <blockquote className="mt-6 flex-1 font-serif text-xl italic leading-relaxed md:text-2xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover object-top"
                  />
                  <span className="eyebrow text-[0.65rem]">{t.name}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-lavender">
        <span
          aria-hidden
          className="absolute -right-10 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-primary/40 md:block"
        />
        <div className="mx-auto max-w-[1320px] px-6 py-20 md:px-10 md:py-24">
          <p className="eyebrow">Your turn in the chair</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">
            Ready for your <span className="font-script text-[1.15em] text-primary">iCatchin moment?</span>
          </h2>
          <Link to="/book" className="btn-glam mt-8">
            Book an appointment <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
