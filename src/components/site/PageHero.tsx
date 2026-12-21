import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section className="bg-lilac">
      <div className="mx-auto grid max-w-[1320px] items-end gap-10 px-6 py-16 md:grid-cols-[1.6fr_1fr] md:px-10 md:py-24">
        <div className="animate-rise">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.88] tracking-tight">
            {title}
            <span className="mt-1 block font-script text-[1.05em] normal-case leading-[0.95] tracking-normal text-violet">
              {accent}
            </span>
          </h1>
        </div>
        <div className="max-w-sm text-sm leading-relaxed md:justify-self-end md:pb-3">{children}</div>
      </div>
    </section>
  );
}
