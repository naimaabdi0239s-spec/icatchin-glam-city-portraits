import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { bookingSchema, contactSchema } from "./requests.schema";
import { estimateTotal, services } from "./site";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const total = estimateTotal(data.service, data.travel);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_requests").insert({
      id,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      service: data.service,
      preferred_date: data.date,
      event_type: data.eventType || null,
      travel: data.travel,
      notes: data.notes || null,
      estimated_total: total,
    });
    if (error) {
      console.error("booking insert failed", error.message);
      return { ok: false as const };
    }
    if (data.website) return { ok: true as const };
    const serviceName = services.find((s) => s.id === data.service)?.bookingName ?? data.service;
    const result = await notifyOwner(
      {
        subject: "New iCatchin Glam appointment request",
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone || "—"}`,
          `Service: ${serviceName}`,
          `Preferred date: ${data.date}`,
          `Event type: ${data.eventType || "—"}`,
          `Travel requested: ${data.travel ? "Yes (+$30)" : "No"}`,
          `Estimated total: $${total}`,
          "",
          data.notes || "(no notes)",
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `booking-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .insert({ id, name: data.name, email: data.email, message: data.message });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false as const };
    }
    if (data.website) return { ok: true as const };
    const result = await notifyOwner(
      {
        subject: "New iCatchin Glam contact note",
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
