import { describe, expect, it } from "vitest";
import { buildQuoteFromPreset, RATE_PRESETS } from "@/data/presets";

describe("RateCraft 30 Industry Presets", () => {
  it("contains 30 unique presets with valid tiers, FAQs, and ScopeCraft handoff slugs", () => {
    expect(RATE_PRESETS).toHaveLength(30);

    const slugs = new Set<string>();
    const titles = new Set<string>();

    for (const p of RATE_PRESETS) {
      expect(slugs.has(p.slug)).toBe(false);
      slugs.add(p.slug);
      expect(titles.has(p.metaTitle)).toBe(false);
      titles.add(p.metaTitle);
      expect(p.tiers).toHaveLength(3);
      expect(p.underpricingTraps).toHaveLength(3);
      expect(p.faqs).toHaveLength(3);
      expect(p.scopeCraftSlug.length).toBeGreaterThan(5);
    }
  });

  it("builds deterministic SSR-safe initial quotes without clock drift", () => {
    const a = buildQuoteFromPreset(RATE_PRESETS[0]);
    const b = buildQuoteFromPreset(RATE_PRESETS[0]);
    expect(a.id).toBe(b.id);
    expect(a.issueDate).toBe("2026-12-12");
    expect(a.validUntil).toBe("2026-12-26");

    const custom = buildQuoteFromPreset(RATE_PRESETS[0], undefined, {
      referenceDateIso: "2026-12-30",
      idSuffix: "live1",
    });
    expect(custom.id).toBe("qt-live1");
    expect(custom.issueDate).toBe("2026-12-30");
    expect(custom.validUntil).toBe("2027-01-13");
  });
});
