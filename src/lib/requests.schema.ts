import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40),
  service: z.enum(["signature", "full-glam", "bridal", "celebration", "glam-party"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  eventType: z.string().trim().max(120),
  travel: z.boolean(),
  notes: z.string().trim().max(2000),
  website: z.string().max(200),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(3000),
  website: z.string().max(200),
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
