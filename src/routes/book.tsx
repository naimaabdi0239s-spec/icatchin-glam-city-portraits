import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field, inputClass } from "@/components/site/Field";
import { PageHero } from "@/components/site/PageHero";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { submitBooking } from "@/lib/requests.functions";
import { estimateTotal, isServiceId, looks, services, TRAVEL_FEE, type ServiceId } from "@/lib/site";

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): { service?: ServiceId } => {
    const service = search["service"];
    return isServiceId(service) ? { service } : {};
  },
  head: () => ({
    meta: [
      { title: "Book an Appointment | iCatchin Glam" },
      {
        name: "description",
        content: "Request your iCatchin Glam appointment: choose your look, your date and whether you need travel.",
      },
      { property: "og:title", content: "Book an Appointment | iCatchin Glam" },
      {
        property: "og:description",
        content: "Request your iCatchin Glam appointment: choose your look, your date and whether you need travel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const search = Route.useSearch();
  const blank = {
    name: "",
    email: "",
    phone: "",
    service: search.service ?? ("signature" as ServiceId),
    date: "",
    eventType: "",
    travel: false,
    notes: "",
    website: "",
  };
  const [form, setForm] = useState(blank);
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitBooking);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setForm(blank);
      } else {
        toast.error("Your request could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Please check your details and try again."),
  });

  const selected = services.find((s) => s.id === form.service);
  const total = estimateTotal(form.service, form.travel);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    mutation.mutate({ data: form });
  }

  return (
    <>
      <PageHero eyebrow="Let’s make it iCatchin" title="Your moment." accent="Your glam.">
        <p>
          Tell us a little about the look you are dreaming of. Your request is saved here, then availability and
          the final details are confirmed with you.
        </p>
      </PageHero>

      <section className="mx-auto grid max-w-[1320px] gap-14 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">The beginning of something beautiful</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Let’s create something that feels{" "}
            <span className="font-script text-[1.2em] text-violet">beautifully you.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            This is an appointment request, not an instant reservation. Your details stay private and are only
            used to respond to your enquiry.
          </p>
          <div className="group mt-10 hidden overflow-hidden bg-plum lg:block">
            <img
              src={selected?.image ?? looks.sleek}
              alt={selected?.alt ?? ""}
              className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[1200ms] group-hover:scale-105"
            />
          </div>
        </div>

        {sent ? (
          <div role="status" className="self-start border border-violet bg-lilac p-10">
            <p className="font-script text-5xl text-violet">Request received.</p>
            <p className="mt-4 font-display text-3xl">
              Thank you — availability and the final details will be confirmed with you.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <button type="button" onClick={() => setSent(false)} className="btn-line">
                Send another request
              </button>
              <Link to="/" className="btn-line">
                Back to home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid content-start gap-6 sm:grid-cols-2">
            <Field id="book-name" label="Your name">
              <input
                id="book-name"
                name="name"
                required
                maxLength={120}
                placeholder="First & last name"
                className={inputClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field id="book-email" label="Email address">
              <input
                id="book-email"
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
            <Field id="book-phone" label="Phone number">
              <input
                id="book-phone"
                name="phone"
                type="tel"
                maxLength={40}
                placeholder="Your best contact number"
                className={inputClass}
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </Field>
            <Field id="book-service" label="Your glam">
              <Select
                value={form.service}
                onValueChange={(v) => {
                  if (isServiceId(v)) setForm({ ...form, service: v });
                }}
              >
                <SelectTrigger
                  id="book-service"
                  className="h-12 rounded-none border-input bg-card px-4 text-sm shadow-none hover:border-violet focus:border-primary focus:ring-primary"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none border-input">
                  {services.map((s) => (
                    <SelectItem key={s.id} value={s.id} className="rounded-none py-2.5">
                      {s.bookingName} — ${s.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field id="book-date" label="Preferred date">
              <input
                id="book-date"
                name="date"
                type="date"
                required
                className={inputClass}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </Field>
            <Field id="book-event" label="Event type">
              <input
                id="book-event"
                name="eventType"
                maxLength={120}
                placeholder="Birthday, bridal, just because…"
                className={inputClass}
                value={form.eventType}
                onChange={(e) => setForm({ ...form, eventType: e.target.value })}
              />
            </Field>
            <div className="flex items-start gap-4 border border-border p-4 transition-colors hover:border-violet sm:col-span-2">
              <Checkbox
                id="book-travel"
                checked={form.travel}
                onCheckedChange={(v) => setForm({ ...form, travel: v === true })}
                className="mt-0.5 h-5 w-5 rounded-none border-foreground"
              />
              <div>
                <label htmlFor="book-travel" className="eyebrow block cursor-pointer text-[0.68rem]">
                  I need travel to my location · +${TRAVEL_FEE}
                </label>
                <p className="mt-1 text-xs text-muted-foreground">
                  Add your location in the notes below so travel details can be confirmed.
                </p>
              </div>
            </div>
            <div className="sm:col-span-2">
              <Field id="book-notes" label="A little about your moment">
                <textarea
                  id="book-notes"
                  name="notes"
                  rows={5}
                  maxLength={2000}
                  placeholder="Your inspiration, location, timing, number of people, or anything else we should know…"
                  className={`${inputClass} h-auto py-3`}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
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
            <div className="border border-violet/50 bg-lilac p-6 sm:col-span-2" aria-live="polite">
              <div className="flex justify-between gap-4 text-sm">
                <span>{selected?.bookingName}</span>
                <span>${selected?.price}</span>
              </div>
              {form.travel && (
                <div className="mt-2 flex justify-between gap-4 text-sm">
                  <span>Travel to your location</span>
                  <span>${TRAVEL_FEE}</span>
                </div>
              )}
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-primary pt-4 font-display text-2xl">
                <span>Estimated total</span>
                <span data-testid="estimated-total">${total}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
              <button type="submit" disabled={mutation.isPending} className="btn-glam">
                {mutation.isPending ? "Sending…" : "Send my request"} <ArrowUpRight aria-hidden />
              </button>
              <p className="max-w-[16rem] text-xs text-muted-foreground">
                An appointment request, not a reservation. Your details stay private.
              </p>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
