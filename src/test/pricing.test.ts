import { describe, expect, it } from "vitest";

import { estimateTotal, services } from "@/lib/site";

describe("service pricing", () => {
  it("lists the five services at their set prices", () => {
    expect(services.map((s) => [s.name, s.price])).toEqual([
      ["Signature", 85],
      ["Full Glam", 120],
      ["Bridal", 140],
      ["Celebration", 140],
      ["Glam Party", 500],
    ]);
  });

  it("adds the $30 travel expense only when travel is requested", () => {
    expect(estimateTotal("signature", false)).toBe(85);
    expect(estimateTotal("signature", true)).toBe(115);
    expect(estimateTotal("glam-party", true)).toBe(530);
  });
});
