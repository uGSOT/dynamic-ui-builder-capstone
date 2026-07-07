import { describe, it, expect } from "vitest";
import {
  resolveFeatureStyles,
  FEATURE_STYLE_DEFAULTS,
  FEATURE_STYLE_PROP_SCHEMA,
} from "./featureStyles.js";

describe("resolveFeatureStyles", () => {
  it("resolves valid default tokens (accentColor primary -> muted tag bg)", () => {
    const r = resolveFeatureStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.cardClass).toBeTruthy();
    expect(r.titleClass).toBeTruthy();
    expect(r.descClass).toBeTruthy();
    expect(r.iconContainerClass).toBeTruthy();
    expect(r.iconClass).toBeTruthy();
    expect(r.iconPixelSize).toBe(18);
    expect(r.accent.tagBg).toContain("bg-[#fdecea]");
    expect(r.headingAlign).toBe("left");
    expect(r.inverted).toBe(false);
  });

  it("falls back for invalid tokens and a non-primary accent color", () => {
    const r = resolveFeatureStyles({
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
      iconColor: "nope",
      iconBg: "nope",
      iconSize: "nope",
      iconRadius: "nope",
      accentColor: "surface",
    });
    expect(r.sectionClass).toContain("py-10");
    expect(r.iconPixelSize).toBe(18);
    expect(r.headingAlign).toBe("left");
    // non-primary accent -> tagBg uses the accent color's own bg
    expect(r.accent.tagBg).toBe("bg-white");
  });

  it("exposes defaults and schema", () => {
    expect(FEATURE_STYLE_DEFAULTS.background).toBe("white");
    expect(Array.isArray(FEATURE_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
