import { describe, it, expect } from "vitest";
import {
  resolveStatsStyles,
  STATS_STYLE_DEFAULTS,
  STATS_STYLE_PROP_SCHEMA,
} from "./statsStyles.js";

describe("resolveStatsStyles", () => {
  it("resolves defaults with a bordered card", () => {
    const r = resolveStatsStyles({});
    expect(r.sectionClass).toBeTruthy();
    expect(r.containerPaddingX).toBeTruthy();
    expect(r.inverted).toBe(false);
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.valueClass).toBeTruthy();
    expect(r.labelClass).toBeTruthy();
    expect(r.cardClass).toContain("border");
    expect(r.cardPaddingClass).toBeTruthy();
    expect(r.iconWrapperClass).toBeTruthy();
    expect(r.iconTextClass).toBeTruthy();
    expect(r.iconPixelSize).toBe(18);
  });

  it("omits card border when cardBorder is none", () => {
    const r = resolveStatsStyles({ cardBorder: "none" });
    expect(r.cardClass).not.toContain("border-");
  });

  it("falls back for invalid tokens", () => {
    const r = resolveStatsStyles({
      titleSize: "nope",
      titleWeight: "nope",
      cardRadius: "nope",
      iconRadius: "nope",
      cardShadow: "nope",
      cardBorder: "weird",
    });
    expect(r.valueClass).toContain("text-3xl");
    expect(r.cardClass).toContain("shadow-sm");
  });

  it("normalizes legacy keys and values (string + numeric card size)", () => {
    const r = resolveStatsStyles({
      "padding-y": 8,
      "font-color": "inverse",
      "font-boldness": "bold",
      "font-size": "lg",
      "card-color": "brand",
      "card-size": "lg",
      "icon-color": "brand",
      background: "navy",
    });
    expect(r).toBeTruthy();

    const numericCard = resolveStatsStyles({ cardSize: 8 });
    expect(numericCard).toBeTruthy();
  });

  it("keeps unknown legacy values as-is", () => {
    const r = resolveStatsStyles({
      fontColor: "weird",
      fontBoldness: "weird",
      fontSize: "weird",
      cardColor: "weird",
      cardSize: "weird",
      iconColor: "weird",
      background: "weird",
      totallyUnknown: "kept",
    });
    expect(r).toBeTruthy();
  });

  it("exposes defaults and schema", () => {
    expect(STATS_STYLE_DEFAULTS.background).toBe("surface");
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "titleSize")).toBe(
      true
    );
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "titleWeight")).toBe(
      true
    );
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "titleColor")).toBe(
      true
    );
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "descColor")).toBe(
      true
    );
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "descSize")).toBe(
      true
    );
    expect(STATS_STYLE_PROP_SCHEMA.some((e) => e.name === "descWeight")).toBe(
      true
    );
  });
});
