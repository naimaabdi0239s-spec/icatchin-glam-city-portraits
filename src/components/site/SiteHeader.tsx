import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

import logo from "@/assets/icatchin-glam-logo.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-6 px-6 md:px-10">
        <Link to="/" aria-label="iCatchin Glam home" className="shrink-0" onClick={() => setOpen(false)}>
          <img
            src={logo.url}
            alt="iCatchin Glam"
            width={804}
            height={306}
            className="h-12 w-auto transition-transform duration-500 hover:scale-105"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="relative py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-violet after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/book" className="btn-glam py-3!">
            Book now <ArrowUpRight aria-hidden />
          </Link>
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center border border-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border bg-background px-6 pb-8 pt-4 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.to} className="border-b border-border">
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-2xl"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/book" onClick={() => setOpen(false)} className="btn-glam mt-6 w-full justify-center">
            Book now <ArrowUpRight aria-hidden />
          </Link>
        </nav>
      )}
    </header>
  );
}
