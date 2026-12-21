import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field, inputClass } from "@/components/site/Field";
import { PhotoStrip, SocialLinks } from "@/components/site/FindUsOnline";
import { PageHero } from "@/components/site/PageHero";
import { submitContact } from "@/lib/requests.functions";
import { feedImages, looks } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Let’s Talk Beauty | iCatchin Glam" },
      {
        name: "description",
        content: "Have a question about a service or a special occasion? Send a private note to iCatchin Glam.",
      },
      { property: "og:title", content: "Contact — Let’s Talk Beauty | iCatchin Glam" },
      {
        property: "og:description",
        content: "Have a question about a service or a special occasion? Send a private note to iCatchin Glam.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const empty = { name: "", email: "", message: "", website: "" };

function ContactPage() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setForm(empty);
      } else {
        toast.error("Your note could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Please check your details and try again."),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    mutation.mutate({ data: form });
  }

  return (
    <>
      <PageHero eyebrow="Have a question? Get in touch" title="Let’s talk" accent="beauty.">
        <p>
          Not sure which service to choose, planning something special, or simply want to ask about your look?
          Send a private note to iCatchin Glam.
        </p>
      </PageHero>

      <section className="mx-auto grid max-w-[1320px] gap-10 px-6 py-12 md:px-10 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <p className="eyebrow">A little note goes a long way</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Questions are always <span className="font-script text-[1.2em] text-violet">in style.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            For a specific date or a price estimate, use the appointment form instead — it includes everything
            needed to start your booking.
          </p>
          <Link to="/book" className="btn-line mt-4">
            Go to appointment request <ArrowUpRight aria-hidden />
          </Link>
          <div className="group mt-10 hidden overflow-hidden bg-plum lg:block">
            <img
              src={looks.pearls}
              alt="Glossy lip and bronze eye with pearl earrings"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </div>
        </div>

        {sent ? (
          <div role="status" className="self-start border border-violet bg-lilac p-10">
            <p className="font-script text-5xl text-violet">Thank you.</p>
            <p className="mt-4 font-display text-3xl">Your note is on its way to iCatchin Glam.</p>
            <button type="button" onClick={() => setSent(false)} className="btn-line mt-8">
              Send another note
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid content-start gap-6 sm:grid-cols-2">
            <Field id="contact-name" label="Your name">
              <input
                id="contact-name"
                name="name"
                required
                maxLength={120}
                placeholder="First & last name"
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field id="contact-email" label="Email address">
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={200}
                placeholder="you@example.com"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="contact-message" label="Your message">
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={3000}
                  rows={7}
                  placeholder="Tell us what you are dreaming of, or ask away…"
                  className={`${inputClass} h-auto py-3`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </Field>
            </div>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
            <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
              <button type="submit" disabled={mutation.isPending} className="btn-glam">
                {mutation.isPending ? "Sending…" : "Send my note"} <ArrowUpRight aria-hidden />
              </button>
              <p className="max-w-[16rem] text-xs text-muted-foreground">
                Your message is private and only used to reply to your enquiry.
              </p>
            </div>
          </form>
        )}
      </section>

      <section className="bg-lilac">
        <div className="mx-auto max-w-[1320px] px-6 py-12 md:px-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Find us online</p>
              <h2 className="mt-4 font-display text-5xl leading-none md:text-6xl">
                Follow the <span className="font-script text-[1.15em] text-violet">fantasy.</span>
              </h2>
            </div>
            <SocialLinks />
          </div>
          <PhotoStrip images={feedImages} className="mt-8 h-[300px] md:h-[440px]" />
        </div>
      </section>
    </>
  );
}
