import { describe, it, expect } from "vitest";
import {
  resolveHowItWorksStyles,
  HOW_IT_WORKS_STYLE_DEFAULTS,
  HOW_IT_WORKS_STYLE_PROP_SCHEMA,
} from "./defaultStyles.js";

describe("resolveHowItWorksStyles", () => {
  it("resolves valid default tokens", () => {
    const r = resolveHowItWorksStyles({});
    expect(r.sectionClass).toContain("py-8");
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.cardClass).toContain("py-6");
    expect(r.titleClass).toBeTruthy();
    expect(r.descClass).toBeTruthy();
    expect(r.iconWrapClass).toBeTruthy();
    expect(r.iconColorClass).toBeTruthy();
    expect(r.iconPx).toBe(18);
    expect(r.accentTextClass).toBeTruthy();
    expect(r.accentBgClass).toBeTruthy();
    expect(r.accentBorderTintClass).toBeTruthy();
    expect(r.connectorClass).toBe("bg-gray-200");
    expect(r.headingAlign).toBe("center");
  });

  it("falls back for every invalid token", () => {
    const r = resolveHowItWorksStyles({
      background: "nope",
      paddingY: 999,
      paddingX: 999,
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
      accentColor: "nope",
    });
    expect(r.sectionClass).toContain("py-8");
    expect(r.cardClass).toContain("py-6");
    expect(r.iconPx).toBe(18);
    expect(r.headingAlign).toBe("center");
  });

  it("exposes defaults and schema", () => {
    expect(HOW_IT_WORKS_STYLE_DEFAULTS.background).toBe("white");
    expect(Array.isArray(HOW_IT_WORKS_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
