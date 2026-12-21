import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import valeriePortrait from "@/assets/valerie-abbott-portrait.jpg.asset.json";
import valerieSmile from "@/assets/valerie-abbott-smile.jpg.asset.json";
import { FaqList } from "@/components/site/FaqList";
import { FeedStrip, SocialLinks } from "@/components/site/FindUsOnline";
import { GlamMenu } from "@/components/site/GlamMenu";
import { Marquee } from "@/components/site/Marquee";
import { faqs, looks, testimonials } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "iCatchin Glam — Beauty that catches the eye" },
      {
        name: "description",
        content:
          "Luxury-inspired makeup artistry: Signature, Full Glam, Bridal, Celebration and Glam Party looks, created around you.",
      },
      { property: "og:title", content: "iCatchin Glam — Beauty that catches the eye" },
      {
        property: "og:description",
        content:
          "Luxury-inspired makeup artistry: Signature, Full Glam, Bridal, Celebration and Glam Party looks, created around you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = ["Soft glam", "Full glam", "Editorial", "Bridal", "Gems & pearls"];

function Hero() {
  return (
    <section className="grid md:grid-cols-2">
      <div className="flex flex-col justify-center bg-lilac px-6 py-20 md:px-16">
        <div className="animate-rise">
          <p className="eyebrow">Luxury makeup artistry</p>
          <h1 className="mt-6 font-display text-6xl uppercase leading-[0.9] md:text-7xl xl:text-8xl">
            Beauty that catches
            <span className="-mt-1 block font-script text-[1.1em] normal-case text-primary">the eye.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Luxury-inspired artistry that enhances your natural beauty, celebrates your individuality, and makes
            every face a masterpiece.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link to="/book" className="btn-glam">
              Book an appointment <ArrowUpRight aria-hidden />
            </Link>
            <Link to="/services" className="btn-line">
              See the menu
            </Link>
          </div>
        </div>
      </div>
      <div className="relative min-h-[520px] overflow-hidden bg-plum md:min-h-[660px]">
        <div className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 rotate-2 bg-cream p-3 pb-12 shadow-frame transition-transform duration-700 hover:rotate-0">
          <img
            src={looks.sleek}
            alt="Sculpted glam with winged liner and a glossy nude lip"
            fetchPriority="high"
            className="aspect-[3/4] w-full object-cover object-top"
          />
        </div>
        <div className="absolute left-[6%] top-[8%] w-[26%] -rotate-6 bg-cream p-2 pb-8 shadow-frame transition-transform duration-700 hover:-translate-y-2 hover:-rotate-3">
          <img
            src={looks.petal}
            alt="Soft glam with petal-pink shimmer"
            className="aspect-square w-full object-cover object-top"
          />
        </div>
        <div className="absolute bottom-[7%] right-[5%] w-[26%] rotate-6 bg-cream p-2 pb-8 shadow-frame transition-transform duration-700 hover:-translate-y-2 hover:rotate-3">
          <img
            src={looks.gloss}
            alt="Full glam on deep skin with a glossy lip"
            className="aspect-square w-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}

function TooGlam() {
  return (
    <section className="bg-lavender">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Makeup at iCatchin</p>
          <h2 className="mt-5 font-display text-7xl uppercase leading-[0.85] md:text-8xl">
            Too
            <span className="block font-script text-[1.05em] normal-case text-primary">Glam?</span>
            Never.
          </h2>
          <p className="mt-6 font-serif text-xl italic">Your face. Your fantasy. Your rules.</p>
          <ul className="mt-6 flex max-w-sm flex-wrap gap-2">
            {categories.map((c) => (
              <li
                key={c}
                className="border border-foreground/60 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                {c}
              </li>
            ))}
          </ul>
          <Link
            to="/book"
            search={{ service: "full-glam" }}
            className="btn-glam mt-10 px-9! py-6! text-sm! shadow-frame"
          >
            Book a makeup look <ArrowUpRight aria-hidden />
          </Link>
        </div>
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          <figure className="group col-span-7 row-span-2 overflow-hidden bg-plum">
            <img
              src={looks.pearls}
              alt="Glossy lip and bronze eye with pearl earrings"
              loading="lazy"
              className="h-full min-h-[340px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </figure>
          <figure className="group col-span-5 mt-10 overflow-hidden bg-plum">
            <img
              src={looks.wing}
              alt="Winged liner and sculpted cheekbones"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </figure>
          <figure className="group col-span-5 overflow-hidden bg-plum">
            <img
              src={looks.bun}
              alt="Slick bun with rosy blush"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </figure>
          <figure className="group col-span-8 col-start-3 overflow-hidden bg-plum">
            <img
              src={looks.reclined}
              alt="Rose blush and soft brown eye, photographed from above"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-2">
        <div>
          <p className="eyebrow">The iCatchin philosophy</p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-6xl">
            Individual beauty.
            <span className="block font-script text-[1.15em] text-violet">Unforgettable glam.</span>
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed">
            Beauty is never one-size-fits-all. At iCatchin Glam, every look begins with you — your features, your
            style and the moment you want to remember.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed">
            From luminous soft glam to a statement-making finish, thoughtful artistry brings out what makes you
            beautifully, confidently yourself.
          </p>
          <Link to="/contact" className="btn-glam mt-8">
            Let’s create your look <ArrowUpRight aria-hidden />
          </Link>
        </div>
        <figure className="relative mx-auto w-full max-w-xl pb-10 pl-6 sm:pl-10">
          <span
            aria-hidden
            className="eyebrow absolute left-0 top-0 origin-top-left translate-y-56 -rotate-90 whitespace-nowrap text-[0.6rem] text-violet"
          >
            In the iCatchin chair
          </span>
          <div className="group w-[78%] overflow-hidden bg-plum">
            <img
              src={valeriePortrait.url}
              alt="Valerie Abbott of Birmingham City Council in a blue velvet blazer and pearls"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </div>
          <div className="absolute right-0 top-[14%] w-[40%] rotate-3 bg-cream p-2 pb-8 shadow-frame transition-transform duration-700 hover:rotate-0">
            <img
              src={valerieSmile.url}
              alt="Valerie Abbott smiling outside in Birmingham"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <figcaption className="relative -mt-12 ml-auto w-[88%] bg-plum px-7 py-7 text-cream sm:px-9">
            <p className="font-script text-4xl leading-[1.05] text-orchid sm:text-5xl">
              Even the best in the city know where to get their glam.
            </p>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-3 border-t border-cream/25 pt-4">
              <span className="font-display text-2xl">Valerie Abbott</span>
              <span className="eyebrow text-[0.6rem] text-cream/80">Birmingham City Council</span>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function FanMail() {
  return (
    <section className="overflow-hidden bg-lilac pb-20 pt-20 md:pb-28 md:pt-28">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-6 px-6 md:px-10">
        <div>
          <p className="eyebrow inline-block border border-primary px-2 py-1 text-[0.6rem] text-primary">Fan mail</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-7xl">
            Notes from the <span className="font-script text-[1.15em] text-violet">chair.</span>
          </h2>
        </div>
        <Link to="/reviews" className="btn-line">
          Read every love note <ArrowUpRight aria-hidden />
        </Link>
      </div>
      <div className="mt-12 overflow-x-auto pb-6 [scrollbar-width:thin]" tabIndex={0} aria-label="Client notes, scroll sideways">
        <div className="w-max -rotate-1 bg-film px-2 shadow-frame">
          <div className="sprockets" aria-hidden />
          <ul className="flex gap-2">
            {testimonials.map((t, i) => (
              <li key={i} className="group w-[270px] shrink-0 md:w-[300px]">
                <div className="overflow-hidden">
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figure className="flex h-[250px] flex-col bg-plum px-5 py-5 text-cream">
                  <p className="eyebrow text-[0.58rem] text-orchid">{t.catch}</p>
                  <blockquote className="mt-3 flex-1 font-serif text-[0.95rem] italic leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="font-script text-3xl text-orchid">{t.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="sprockets" aria-hidden />
        </div>
      </div>
    </section>
  );
}

function OnlineAndFaq() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[1320px] gap-16 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <p className="eyebrow">Find us online</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-6xl">
            Follow the <span className="font-script text-[1.15em] text-violet">fantasy.</span>
          </h2>
          <FeedStrip count={4} className="mt-8 h-[320px] md:h-[400px]" />
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
        <div id="faq" className="lg:border-l lg:border-border lg:pl-20">
          <p className="eyebrow">Good to know</p>
          <h2 className="mt-4 font-display text-5xl leading-none md:text-6xl">
            A little <span className="font-script text-[1.15em] text-violet">Q&amp;A.</span>
          </h2>
          <p className="mt-4 text-sm">
            Everything you need before your moment in the chair. Still curious? Send us a note.
          </p>
          <div className="mt-8">
            <FaqList items={faqs.slice(0, 4)} />
          </div>
          <Link to="/contact" className="btn-line mt-8">
            Ask a question <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Marquee />
      <GlamMenu />
      <TooGlam />
      <Philosophy />
      <FanMail />
      <OnlineAndFaq />
    </>
  );
}
