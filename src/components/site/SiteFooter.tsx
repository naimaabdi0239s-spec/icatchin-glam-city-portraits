import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import pattern from "@/assets/footer-pattern-tile.jpg.asset.json";
import logoLight from "@/assets/icatchin-glam-logo-light.png.asset.json";
import { contactEmail, glamHours, socials } from "@/lib/site";

const heading = "font-script text-3xl text-orchid";
const link =
  "text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/85 transition-colors hover:text-orchid";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-film text-cream">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-center bg-repeat"
        style={{ backgroundImage: `url(${pattern.url})`, backgroundSize: "720px auto" }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-film/35" />
      <div className="mx-auto max-w-[1320px] px-6 py-12 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.5fr_0.8fr_1fr_1fr] md:gap-8">
          <div className="flex flex-col items-start justify-self-start md:items-stretch">
            <Link to="/" aria-label="iCatchin Glam home" className="inline-block">
              <img
                src={logoLight.url}
                alt="iCatchin Glam"
                width={804}
                height={306}
                loading="lazy"
                className="h-20 w-auto"
              />
            </Link>
            <Link to="/book" className="btn-glam btn-glam-light mt-6 justify-center">
              Book a look <ArrowUpRight aria-hidden />
            </Link>
          </div>
          <div>
            <h2 className={heading}>Explore</h2>
            <nav aria-label="Footer" className="mt-4 flex flex-col items-start gap-3">
              <Link to="/services" className={link}>
                Services
              </Link>
              <Link to="/reviews" className={link}>
                Reviews
              </Link>
              <Link to="/contact" className={link}>
                Contact
              </Link>
              <Link to="/book" className={link}>
                Book an appointment
              </Link>
            </nav>
          </div>
          <div>
            <h2 className={heading}>Glam hours</h2>
            <ul className="mt-4 space-y-2 text-sm text-cream/90">
              {glamHours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Get in touch</h2>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a href={`mailto:${contactEmail}`} className="text-sm text-cream underline-offset-4 hover:underline">
                {contactEmail}
              </a>
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-2`}>
                  {s.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
