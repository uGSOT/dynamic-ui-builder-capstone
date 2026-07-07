import { describe, it, expect } from "vitest";
import {
  resolvePricingStyles,
  PRICING_STYLE_DEFAULTS,
  PRICING_STYLE_PROP_SCHEMA,
} from "./pricingStyles.js";

describe("resolvePricingStyles", () => {
  it("resolves valid default tokens", () => {
    const r = resolvePricingStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.cardClass).toBeTruthy();
    expect(r.cardBaseClass).toBeTruthy();
    expect(r.cardBorderClass).toBeTruthy();
    expect(r.titleClass).toBeTruthy();
    expect(r.descClass).toBeTruthy();
    expect(r.accentTextClass).toBeTruthy();
    expect(r.accentBgClass).toBeTruthy();
    expect(r.accentBorderClass).toBeTruthy();
    expect(r.headingAlign).toBe("center");
  });

  it("falls back for every invalid token", () => {
    const r = resolvePricingStyles({
      background: "nope",
      paddingY: 999,
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
      headingAlign: undefined,
      subheadingColor: "nope",
      subheadingSize: "nope",
      subheadingWeight: "nope",
      cardBg: "nope",
      cardBorder: "nope",
      cardBorderColor: "nope",
      cardRadius: "nope",
      cardShadow: "nope",
      cardPaddingY: 999,
      cardPaddingX: 999,
      titleColor: "nope",
      titleSize: "nope",
      titleWeight: "nope",
      descColor: "nope",
      descSize: "nope",
      descWeight: "nope",
      accentColor: "nope",
    });
    expect(r.sectionClass).toContain("py-12");
    expect(r.headingAlign).toBe("center");
  });

  it("exposes defaults and schema", () => {
    expect(PRICING_STYLE_DEFAULTS.background).toBe("white");
    expect(Array.isArray(PRICING_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
