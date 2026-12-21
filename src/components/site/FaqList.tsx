import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion.Root type="single" collapsible defaultValue="faq-0" className="border-t border-foreground/25">
      {items.map((item, i) => (
        <Accordion.Item key={item.q} value={`faq-${i}`} className="group/faq border-b border-foreground/25">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center gap-5 py-5 text-left transition-colors hover:text-violet">
              <span className="w-6 shrink-0 text-[0.65rem] font-semibold tracking-[0.2em] text-violet">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 font-display text-xl leading-snug md:text-2xl">{item.q}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-foreground/40 transition-all duration-300 group-data-[state=open]/faq:rotate-45 group-data-[state=open]/faq:border-primary group-data-[state=open]/faq:bg-primary group-data-[state=open]/faq:text-primary-foreground">
                <Plus className="h-4 w-4" aria-hidden />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-xl pb-6 pl-11 pr-12 text-sm leading-relaxed">{item.a}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
