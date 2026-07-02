import { describe, it, expect } from "vitest";
import { careers } from "./careers";

describe("careers data", () => {
  it("has between 5 and 6 profiles", () => {
    expect(careers.length).toBeGreaterThanOrEqual(5);
    expect(careers.length).toBeLessThanOrEqual(6);
  });

  it("has unique slugs", () => {
    const slugs = careers.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every career at least one non-zero trait", () => {
    for (const career of careers) {
      const total = Object.values(career.traits).reduce(
        (sum, v) => sum + (v ?? 0),
        0
      );
      expect(total).toBeGreaterThan(0);
    }
  });

  it("gives every career at least one pro and one con", () => {
    for (const career of careers) {
      expect(career.prosCons.pros.length).toBeGreaterThan(0);
      expect(career.prosCons.cons.length).toBeGreaterThan(0);
    }
  });
});
