import { describe, it, expect } from "vitest";
import {
  resolveHeroStyles,
  HERO_STYLE_DEFAULTS,
  HERO_STYLE_PROP_SCHEMA,
} from "./heroStyles.js";

describe("resolveHeroStyles", () => {
  it("resolves valid default tokens with left-aligned heading", () => {
    const r = resolveHeroStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.headingClass).toContain("text-left");
    expect(r.subheadingClass).toContain("text-left");
    expect(r.headingAlign).toBe("left");
    expect(r.accent.text).toBeTruthy();
  });

  it("falls back for invalid tokens and supports centered headings", () => {
    const r = resolveHeroStyles({
      background: "nope",
      paddingY: 999,
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
      subheadingColor: "nope",
      subheadingSize: "nope",
      subheadingWeight: "nope",
      accentColor: "nope",
      headingAlign: "center",
    });
    expect(r.sectionClass).toContain("py-10");
    expect(r.headingClass).toContain("text-center");
  });

  it("supports right-aligned headings", () => {
    expect(resolveHeroStyles({ headingAlign: "right" }).headingClass).toContain(
      "text-right"
    );
  });

  it("defaults heading alignment to left when nullish", () => {
    const r = resolveHeroStyles({ headingAlign: undefined });
    expect(r.headingAlign).toBe("left");
    expect(r.headingClass).toContain("text-left");
  });

  it("exposes defaults and schema", () => {
    expect(HERO_STYLE_DEFAULTS.background).toBe("white");
    expect(Array.isArray(HERO_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
