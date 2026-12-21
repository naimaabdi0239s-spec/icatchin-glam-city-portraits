import type { ReactNode } from "react";

export const inputClass =
  "h-12 w-full border border-input bg-card px-4 text-sm outline-hidden transition-colors placeholder:text-muted-foreground/70 hover:border-violet focus:border-primary focus:ring-1 focus:ring-primary";

export function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block text-[0.62rem]">
        {label}
      </label>
      {children}
    </div>
  );
}
