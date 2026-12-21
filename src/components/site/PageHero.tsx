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
      <div className="mx-auto max-w-[1320px] px-6 py-12 md:px-10 md:py-16">
        <div className="animate-rise">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.88] tracking-tight">
            {title}
            <span className="mt-1 block font-script text-[1.05em] normal-case leading-[0.95] tracking-normal text-violet">
              {accent}
            </span>
          </h1>
        </div>
        <div className="mt-6 max-w-md text-sm leading-relaxed">{children}</div>
      </div>
    </section>
  );
}
