import { describe, it, expect } from "vitest";
import {
  resolveNavbarStyles,
  NAVBAR_STYLE_DEFAULTS,
} from "./navbarStyles.js";

describe("resolveNavbarStyles", () => {
  it("resolves defaults", () => {
    const nav = resolveNavbarStyles();
    expect(nav.headerClass).toContain("bg-surface");
    expect(nav.ctaStyle).toBe("brand");
    expect(nav.inverted).toBe(false);
  });

  it("inverts colors for navy and blur backgrounds", () => {
    expect(resolveNavbarStyles({ background: "navy" }).inverted).toBe(true);
    expect(resolveNavbarStyles({ background: "blur" }).inverted).toBe(true);
    expect(resolveNavbarStyles({ background: "navy" }).mobileMenuClass).toContain(
      "bg-navy-elevated"
    );
  });

  it("handles the transparent-hero variant when not scrolled (dark and light tones)", () => {
    const dark = resolveNavbarStyles(
      { background: "transparent" },
      { variant: "transparent-hero", scrolled: false, heroTone: "dark" }
    );
    expect(dark.inverted).toBe(true);

    const light = resolveNavbarStyles(
      { background: "transparent" },
      { variant: "transparent-hero", scrolled: false, heroTone: "light" }
    );
    expect(light.inverted).toBe(false);
  });

  it("uses the scrolled background for the transparent-hero variant when scrolled", () => {
    const nav = resolveNavbarStyles(
      { background: "transparent", scrolledBackground: "navy" },
      { variant: "transparent-hero", scrolled: true }
    );
    expect(nav.inverted).toBe(true);
  });

  it("normalizes legacy style keys and values", () => {
    const nav = resolveNavbarStyles({
      padding: "compact",
      border: "subtle",
      linkSize: "md",
      background: "muted",
      scrolledBackground: "blur",
      linkTone: "muted",
    });
    expect(nav.headerClass).toContain("bg-surface-muted");
  });

  it("passes through non-string legacy padding and unknown tokens", () => {
    const nav = resolveNavbarStyles({
      padding: 8,
      border: "rainbow",
      linkSize: "gigantic",
      logoSize: "nope",
      logoColor: "muted",
      logoOpacity: "60",
      accentColor: "primary",
      iconColor: "surface",
    });
    expect(nav.logoImageStyle.filter).toBe("grayscale(100%)");
    expect(nav.logoImageStyle.opacity).toBe(0.6);
  });

  it("falls back to defaults for unknown link sizes and opacity", () => {
    const nav = resolveNavbarStyles({
      descSize: "unknown-size",
      logoColor: "surface",
      logoOpacity: "weird",
    });
    expect(nav.linkSize.text).toBe("text-sm");
    expect(nav.logoImageStyle.opacity).toBe(1);
    expect(nav.logoImageStyle.filter).toBe("none");
  });

  it("handles a non-primary accent color and unknown padding scale", () => {
    const nav = resolveNavbarStyles({
      accentColor: "surface",
      paddingX: 99,
      descColor: "muted",
    });
    expect(nav.logoIconBoxClass).toContain("group-hover:opacity-90");
    expect(nav.innerClass).toContain("px-6");
  });

  it("resolves inverted logo text for known and unknown logo colors", () => {
    const known = resolveNavbarStyles({ background: "navy", logoColor: "surface" });
    expect(known.logoTextClass).toBeTruthy();
    const unknown = resolveNavbarStyles({ background: "navy", logoColor: "zzz" });
    expect(unknown.logoTextClass).toBeTruthy();
  });

  it("falls back to blur/brand when scrolledBackground and ctaStyle are explicitly undefined", () => {
    const nav = resolveNavbarStyles(
      { scrolledBackground: undefined, ctaStyle: undefined },
      { variant: "transparent-hero", scrolled: true }
    );
    expect(nav.ctaStyle).toBe("brand");
    expect(nav.inverted).toBe(true);
  });

  it("exposes the style defaults", () => {
    expect(NAVBAR_STYLE_DEFAULTS.background).toBe("surface");
  });
});
