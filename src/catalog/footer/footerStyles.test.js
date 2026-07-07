import { describe, it, expect } from "vitest";
import {
  resolveFooterStyles,
  FOOTER_STYLE_DEFAULTS,
  FOOTER_STYLE_PROP_SCHEMA,
} from "./footerStyles.js";

describe("resolveFooterStyles", () => {
  it("resolves valid default tokens", () => {
    const r = resolveFooterStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.logoClass).toBeTruthy();
    expect(r.headingClass).toBeTruthy();
    expect(r.descClass).toBeTruthy();
    expect(r.linkClass).toBeTruthy();
    expect(r.borderClass).toBeTruthy();
    expect(r.iconClass).toBeTruthy();
    expect(r.accentBgClass).toBeTruthy();
    expect(r.accentTextClass).toBeTruthy();
  });

  it("falls back for every invalid token", () => {
    const r = resolveFooterStyles({
      background: "nope",
      paddingY: 999,
      logoColor: "nope",
      logoSize: "nope",
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
      descColor: "nope",
      descSize: "nope",
      linkColor: "nope",
      linkSize: "nope",
      borderColor: "nope",
      iconColor: "nope",
      iconBg: "nope",
      iconRadius: "nope",
      accentColor: "nope",
    });
    expect(r.sectionClass).toContain("py-12");
    expect(r.logoClass).toContain("h-8");
  });

  it("exposes defaults and schema", () => {
    expect(FOOTER_STYLE_DEFAULTS.background).toBe("surface");
    expect(Array.isArray(FOOTER_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
