import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import valeriePortrait from "@/assets/valerie-abbott-portrait.jpg.asset.json";
import valerieSmile from "@/assets/valerie-abbott-smile.jpg.asset.json";
import { FaqList } from "@/components/site/FaqList";
import { FeedRow, PhotoStrip, SocialLinks } from "@/components/site/FindUsOnline";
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
      <div className="flex flex-col justify-center bg-lilac px-6 py-14 md:px-12 lg:px-16">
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
      <div className="relative min-h-[460px] overflow-hidden bg-plum md:min-h-[580px]">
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

const glamShots = [
  { src: looks.pearls, alt: "Glossy lip and bronze eye with pearl earrings" },
  { src: looks.wing, alt: "Winged liner and sculpted cheekbones" },
  { src: looks.bun, alt: "Slick bun with rosy blush" },
  { src: looks.reclined, alt: "Rose blush and soft brown eye, photographed from above" },
];

function TooGlam() {
  return (
    <section className="bg-lavender">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-6 py-14 md:grid-cols-[0.75fr_1.25fr] md:gap-10 md:px-10 md:py-16">
        <div>
          <p className="eyebrow">Makeup at iCatchin</p>
          <h2 className="mt-4 font-display text-7xl uppercase leading-[0.85] lg:text-8xl">
            Too
            <span className="block font-script text-[1.05em] normal-case text-primary">Glam?</span>
            Never.
          </h2>
          <p className="mt-5 font-serif text-xl italic">Your face. Your fantasy. Your rules.</p>
          <ul className="mt-5 flex max-w-sm flex-wrap gap-2">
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
            className="btn-glam mt-8 px-8! py-5! text-sm! shadow-frame"
          >
            Book a makeup look <ArrowUpRight aria-hidden />
          </Link>
        </div>
        <PhotoStrip images={glamShots} className="h-[380px] md:h-[500px] lg:h-[560px]" />
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-[1320px] items-stretch gap-8 px-6 py-14 md:grid-cols-2 md:gap-10 md:px-10 md:py-16">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="eyebrow">The iCatchin philosophy</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.02] lg:text-6xl">
              Individual beauty.
              <span className="block font-script text-[1.15em] text-violet">Unforgettable glam.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed">
              Beauty is never one-size-fits-all. At iCatchin Glam, every look begins with you — your features, your
              style and the moment you want to remember.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed">
              From luminous soft glam to a statement-making finish, thoughtful artistry brings out what makes you
              beautifully, confidently yourself.
            </p>
          </div>
          <div>
            <Link to="/contact" className="btn-glam">
              Let’s create your look <ArrowUpRight aria-hidden />
            </Link>
          </div>
        </div>
        <figure className="flex flex-col">
          <div className="grid grid-cols-[1.3fr_1fr] gap-2">
            <div className="group overflow-hidden bg-plum">
              <img
                src={valeriePortrait.url}
                alt="Valerie Abbott of Birmingham City Council in a blue velvet blazer and pearls"
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover object-top transition-transform duration-[1200ms] lg:aspect-square group-hover:scale-105"
              />
            </div>
            <div className="group overflow-hidden bg-plum">
              <img
                src={valerieSmile.url}
                alt="Valerie Abbott smiling outside in Birmingham"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
              />
            </div>
          </div>
          <figcaption className="bg-plum px-6 py-5">
            <p className="font-script text-2xl leading-tight text-lilac md:text-3xl">
              Even the best in the city know where to get their glam.
            </p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 border-t border-lilac/25 pt-3 text-lilac">
              <span className="font-display text-lg">Valerie Abbott</span>
              <span className="eyebrow text-[0.58rem]">Birmingham City Council</span>
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const arrowButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-foreground/60 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground";

function FanMail() {
  const track = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) =>
    track.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  return (
    <section className="bg-lavender">
      <div className="mx-auto max-w-[1320px] px-6 py-14 md:px-10 md:py-16">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
          <div className="min-w-0">
            <p className="eyebrow">Fan mail</p>
            <h2 className="mt-3 font-display text-5xl leading-none md:text-7xl">
              Notes from the <span className="font-script text-[1.15em] text-violet">chair.</span>
            </h2>
          </div>
          <div className="flex shrink-0 gap-2 pb-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous notes" className={arrowButton}>
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next notes" className={arrowButton}>
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Client notes, scroll sideways"
          className="mt-8 flex snap-x gap-4 overflow-x-auto [scrollbar-width:none]"
        >
          {testimonials.map((t, i) => (
            <li key={i} className={`w-[270px] shrink-0 snap-start md:w-[295px] ${i % 2 === 1 ? "pt-4" : "pb-4"}`}>
              <figure className={`flex h-full flex-col p-6 ${i % 2 === 1 ? "bg-lilac" : "bg-cream"}`}>
                <p className="eyebrow text-[0.58rem]">{t.catch}</p>
                <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img
                    src={t.image}
                    alt=""
                    loading="lazy"
                    className="h-10 w-10 rounded-full object-cover object-top"
                  />
                  <span className="eyebrow text-[0.62rem]">{t.name}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link to="/reviews" className="btn-line mt-8">
          Read every love note <ArrowUpRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}

function FindUsOnline() {
  return (
    <section className="bg-background pb-14 md:pb-16">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-x-10 gap-y-5 px-6 pb-8 pt-14 md:px-10 md:pt-16">
        <div>
          <p className="eyebrow">Find us online</p>
          <h2 className="mt-3 font-display text-5xl leading-none md:text-7xl">
            Follow the <span className="font-script text-[1.15em] text-violet">fantasy.</span>
          </h2>
        </div>
        <div className="pb-2">
          <SocialLinks />
        </div>
      </div>
      <FeedRow />
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-lilac">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-6 py-14 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:px-10 md:py-16">
        <div>
          <p className="eyebrow">Good to know</p>
          <h2 className="mt-3 font-display text-5xl leading-none lg:text-6xl">
            A little <span className="font-script text-[1.15em] text-violet">Q&amp;A.</span>
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Everything you need before your moment in the chair. Still curious? Send us a note.
          </p>
          <Link to="/contact" className="btn-line mt-6">
            Ask a question <ArrowUpRight aria-hidden />
          </Link>
        </div>
        <FaqList items={faqs.slice(0, 4)} />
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
      <FindUsOnline />
      <Faq />
    </>
  );
}
