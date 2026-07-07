import { describe, it, expect } from "vitest";
import {
  resolveColorText,
  resolveColorBg,
  resolveColorBorder,
  resolveStyleTokens,
  STYLE_PROP_SCHEMA,
} from "./styleTokens.js";

describe("styleTokens color helpers", () => {
  it("resolves valid color tokens", () => {
    expect(resolveColorText("primary")).toBe("text-brand");
    expect(resolveColorBg("primary")).toBe("bg-brand");
    expect(resolveColorBorder("primary")).toBe("border-brand");
  });

  it("falls back for unknown color tokens", () => {
    expect(resolveColorText("nope")).toBe("text-ink");
    expect(resolveColorBg("nope")).toBe("bg-surface");
    expect(resolveColorBorder("nope")).toBe("border-border");
  });
});

describe("resolveStyleTokens", () => {
  it("resolves defaults (bordered card)", () => {
    const t = resolveStyleTokens({});
    expect(t.sectionClass).toContain("py-");
    expect(t.headingClass).toContain("text-left");
    expect(t.cardClass).toContain("border");
    expect(t.iconContainerClass).toContain("h-10");
    expect(t.iconPixelSize).toBe(18);
    expect(t.logoOpacityClass).toBe("opacity-100");
    expect(t.accentBgClass).toBeTruthy();
  });

  it("omits border classes when cardBorder is none", () => {
    const t = resolveStyleTokens({ cardBorder: "none" });
    expect(t.cardClass).not.toContain("border-");
  });

  it("supports centered and right headings", () => {
    expect(resolveStyleTokens({ headingAlign: "center" }).headingClass).toContain(
      "text-center"
    );
    expect(resolveStyleTokens({ headingAlign: "right" }).headingClass).toContain(
      "text-right"
    );
  });

  it("falls back for invalid tokens across all groups", () => {
    const t = resolveStyleTokens({
      background: "nope",
      paddingY: 999,
      paddingX: 999,
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
      headingAlign: "nope",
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
      logoOpacity: "nope",
      accentColor: "nope",
    });
    expect(t.sectionClass).toBeTruthy();
    expect(t.iconPixelSize).toBe(18);
  });

  it("exposes the shared style prop schema", () => {
    expect(STYLE_PROP_SCHEMA.some((e) => e.name === "background")).toBe(true);
  });
});
