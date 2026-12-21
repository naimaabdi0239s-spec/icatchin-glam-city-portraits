import look01 from "@/assets/look-01.jpg.asset.json";
import look02 from "@/assets/look-02.jpg.asset.json";
import look03 from "@/assets/look-03.jpg.asset.json";
import look04 from "@/assets/look-04.jpg.asset.json";
import look05 from "@/assets/look-05.jpg.asset.json";
import look06 from "@/assets/look-06.jpg.asset.json";
import look07 from "@/assets/look-07.jpg.asset.json";
import look08 from "@/assets/look-08.jpg.asset.json";
import look09 from "@/assets/look-09.jpg.asset.json";
import look10 from "@/assets/look-10.jpg.asset.json";
import look11 from "@/assets/look-11.jpg.asset.json";
import look12 from "@/assets/look-12.jpg.asset.json";
import look13 from "@/assets/look-13.jpg.asset.json";

export const looks = {
  blush: look01.url,
  reclined: look02.url,
  sleek: look03.url,
  satin: look04.url,
  petal: look05.url,
  halter: look06.url,
  updo: look07.url,
  pearls: look08.url,
  bun: look09.url,
  gloss: look10.url,
  drama: look11.url,
  wing: look12.url,
  sparkle: look13.url,
};

export const TRAVEL_FEE = 30;

export type ServiceId = "signature" | "full-glam" | "bridal" | "celebration" | "glam-party";

export type Service = {
  id: ServiceId;
  number: string;
  eyebrow: string;
  name: string;
  bookingName: string;
  price: number;
  description: string;
  note?: string;
  image: string;
  /** Focal point for landscape crops, as a CSS object-position value. */
  focus: string;
  alt: string;
};

export const services: Service[] = [
  {
    id: "signature",
    number: "01",
    eyebrow: "Soft & timeless",
    name: "Signature",
    bookingName: "The Signature Catch",
    price: 85,
    description:
      "Polished, luminous skin, softly defined eyes and a finish that still feels completely like you.",
    image: looks.satin,
    focus: "50% 22%",
    alt: "Soft glam with luminous skin and a nude lip",
  },
  {
    id: "full-glam",
    number: "02",
    eyebrow: "Bold & unforgettable",
    name: "Full Glam",
    bookingName: "The Full Glam Catch",
    price: 120,
    description:
      "A flawless, camera-ready look with sculpted detail, statement eyes and lashes that enter first.",
    image: looks.drama,
    focus: "50% 40%",
    alt: "Full glam with a dramatic pink and black eye",
  },
  {
    id: "bridal",
    number: "03",
    eyebrow: "Your forever moment",
    name: "Bridal",
    bookingName: "The Bridal Catch",
    price: 140,
    description:
      "Elegant, enduring beauty designed around your features, your ceremony and the photographs you will keep forever.",
    image: looks.halter,
    focus: "50% 15%",
    alt: "Bridal glam with a soft updo and white halter dress",
  },
  {
    id: "celebration",
    number: "04",
    eyebrow: "Made to celebrate",
    name: "Celebration",
    bookingName: "The Celebration Catch",
    price: 140,
    description:
      "Birthday, graduation and special-occasion glam with a little extra magic for your moment in the spotlight.",
    image: looks.sparkle,
    focus: "50% 20%",
    alt: "Celebration glam with a sleek bun and sparkling straps",
  },
  {
    id: "glam-party",
    number: "05",
    eyebrow: "Better together",
    name: "Glam Party",
    bookingName: "The Glam Party",
    price: 500,
    description:
      "A shared glam experience for five people, created for beautiful mornings, big entrances and even better photos.",
    note: "Total for five",
    image: looks.blush,
    focus: "50% 20%",
    alt: "Party glam with winged liner and flushed cheeks",
  },
];

export function isServiceId(value: unknown): value is ServiceId {
  return services.some((s) => s.id === value);
}

/** Estimated total: the service price, plus the $30 travel expense when requested. */
export function estimateTotal(serviceId: ServiceId, travel: boolean): number {
  const service = services.find((s) => s.id === serviceId);
  if (!service) throw new Error(`Unknown service: ${serviceId}`);
  return service.price + (travel ? TRAVEL_FEE : 0);
}

export const testimonials = [
  {
    catch: "The Full Glam Catch",
    quote:
      "I walked in with three saved looks and no plan. The artist understood the vibe immediately — I left feeling like the most polished version of myself.",
    name: "Amara O.",
    image: looks.sleek,
  },
  {
    catch: "The Signature Catch",
    quote:
      "My skin looked like skin, just luminous and flawless. I caught myself smiling in every mirror on the way home.",
    name: "Jess T.",
    image: looks.petal,
  },
  {
    catch: "The Bridal Catch",
    quote:
      "Calm, thoughtful and so talented. The makeup lasted through every happy tear and every single photograph is a keeper.",
    name: "Chloé D.",
    image: looks.updo,
  },
  {
    catch: "The Celebration Catch",
    quote:
      "She made my birthday glam feel completely personal. The tiny details were everything — I never wanted to take it off.",
    name: "Lola M.",
    image: looks.sparkle,
  },
  {
    catch: "The Glam Party",
    quote:
      "Five faces, five different visions, and every one of us felt incredible. It turned getting ready into the best part of the night.",
    name: "Zainab R.",
    image: looks.gloss,
  },
  {
    catch: "The Signature Catch",
    quote:
      "No heavy feeling, no one-size-fits-all look. Just beautiful artistry and the loveliest, most reassuring experience.",
    name: "Priya K.",
    image: looks.wing,
  },
];

export const faqs = [
  {
    q: "Do I need a deposit?",
    a: "Yes — a deposit secures your appointment and comes off your final total. We will confirm the amount and payment details before your booking is final.",
  },
  {
    q: "Can I bring inspiration photos?",
    a: "Please do. Screenshots, a Pinterest board, a colour you love or an entire mood are all welcome. Your look is always adapted to your features and personal style.",
  },
  {
    q: "What if I am running late?",
    a: "Send a message as soon as you can. Your appointment time is reserved for you; arriving more than 15 minutes late may mean simplifying the look so it can still be finished beautifully.",
  },
  {
    q: "Do you offer group bookings?",
    a: "Yes. The Glam Party is designed for five people and is perfect for birthdays, bridal mornings and celebrations. Use the booking form to share your date and plans.",
  },
  {
    q: "Can you travel to me?",
    a: "Yes, travel can be added to any service for $30. Mention your location in the request notes so the details can be confirmed with you.",
  },
  {
    q: "Is my appointment confirmed when I send the form?",
    a: "Not yet. The form sends an appointment request, not an instant reservation. We will reply to confirm availability, timing and the next steps.",
  },
];

export const socials = [
  { label: "Instagram", href: "https://instagram.com/icatchinglam" },
  { label: "TikTok", href: "https://tiktok.com/@icatchinglam" },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/ideas/editorial-makeup-for-dark-skin/949934743833/",
  },
];

export const contactEmail = "hello@icatchinglam.com";

export const glamHours = [
  "Tue – Fri · 10:00 – 19:00",
  "Saturday · 08:00 – 18:00",
  "Sun – Mon · by request",
];

export const feedImages = [
  { src: looks.satin, alt: "Soft glam in black satin" },
  { src: looks.bun, alt: "Slick bun with winged liner" },
  { src: looks.blush, alt: "Flushed cheeks and a nude lip" },
  { src: looks.drama, alt: "Dramatic pink and black eye" },
  { src: looks.halter, alt: "Bridal glam in a white halter" },
  { src: looks.pearls, alt: "Glossy lip with pearl earrings" },
];
