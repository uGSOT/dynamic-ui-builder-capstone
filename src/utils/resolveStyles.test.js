import { describe, it, expect } from "vitest";
import { resolveStyles, STYLE_DEFAULTS } from "./resolveStyles.js";

describe("resolveStyles", () => {
  it("resolves all class groups from defaults (valid token lookups)", () => {
    const r = resolveStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.headingClass).toContain("text-left");
    expect(r.subheadingClass).toBeTruthy();
    expect(r.cardClass).toBeTruthy();
    expect(r.titleClass).toBeTruthy();
    expect(r.descClass).toBeTruthy();
    expect(r.iconContainerClass).toBeTruthy();
    expect(r.iconClass).toBeTruthy();
    expect(r.logoClass).toBeTruthy();
    expect(r.accent.text).toBeTruthy();
    expect(r.headingAlign).toBe("left");
  });

  it("falls back to defaults when token keys are invalid (right-hand ?? branches)", () => {
    const r = resolveStyles({
      background: "nope",
      paddingY: 999,
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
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
      logoSize: "nope",
      logoColor: "nope",
      logoOpacity: undefined,
      accentColor: "nope",
      headingAlign: "center",
    });
    expect(r.headingClass).toContain("text-center");
    // logoOpacity undefined -> falls back to "100"
    expect(r.logoClass).toContain("opacity-100");
  });

  it("supports right-aligned headings", () => {
    const r = resolveStyles({ headingAlign: "right" });
    expect(r.headingClass).toContain("text-right");
  });

  it("defaults headingAlign to left when it is nullish", () => {
    const r = resolveStyles({ headingAlign: undefined });
    expect(r.headingAlign).toBe("left");
    expect(r.headingClass).toContain("text-left");
  });

  it("exposes STYLE_DEFAULTS", () => {
    expect(STYLE_DEFAULTS.background).toBe("white");
  });
});
