import { describe, it, expect } from "vitest";
import { resolveSection } from "./resolveSection.js";

const baseSection = {
  id: "hero-1",
  type: "hero",
  variant: "centered",
  props: { headline: "Base", subtext: "Base subtext" },
  styles: { paddingY: 8, background: "surface" },
  responsive: {
    mobile: { props: { headline: "Mobile" }, styles: { paddingY: 4 } },
    tablet: { styles: { paddingY: 6 } },
    desktop: { styles: { paddingY: 10 } },
  },
};

describe("resolveSection", () => {
  it("returns base props/styles for desktop cascade (all breakpoints applied)", () => {
    const resolved = resolveSection(baseSection, "desktop");
    // desktop cascade = mobile -> tablet -> desktop, last wins
    expect(resolved.styles.paddingY).toBe(10);
    expect(resolved.props.headline).toBe("Mobile");
    expect(resolved.props.subtext).toBe("Base subtext");
  });

  it("applies only the mobile override at the mobile breakpoint", () => {
    const resolved = resolveSection(baseSection, "mobile");
    expect(resolved.styles.paddingY).toBe(4);
    expect(resolved.props.headline).toBe("Mobile");
  });

  it("cascades mobile then tablet at the tablet breakpoint", () => {
    const resolved = resolveSection(baseSection, "tablet");
    expect(resolved.styles.paddingY).toBe(6);
    // headline still comes from the mobile override (tablet does not set it)
    expect(resolved.props.headline).toBe("Mobile");
  });

  it("defaults to the desktop cascade for an unknown viewport", () => {
    const resolved = resolveSection(baseSection, "watch");
    expect(resolved.styles.paddingY).toBe(10);
  });

  it("does not mutate the original section", () => {
    const snapshot = structuredClone(baseSection);
    resolveSection(baseSection, "mobile");
    expect(baseSection).toEqual(snapshot);
  });

  it("handles sections without props, styles, or responsive", () => {
    const resolved = resolveSection({ type: "hero", variant: "centered" });
    expect(resolved.props).toEqual({});
    expect(resolved.styles).toEqual({});
  });

  it("applies a props-only override (no styles key)", () => {
    const section = {
      type: "hero",
      variant: "centered",
      props: { headline: "Base" },
      styles: { paddingY: 8 },
      responsive: { mobile: { props: { headline: "Mobile" } } },
    };
    const resolved = resolveSection(section, "mobile");
    expect(resolved.props.headline).toBe("Mobile");
    expect(resolved.styles.paddingY).toBe(8);
  });

  it("applies a styles-only override (no props key)", () => {
    const section = {
      type: "hero",
      variant: "centered",
      props: { headline: "Base" },
      responsive: { mobile: { styles: { paddingY: 2 } } },
    };
    const resolved = resolveSection(section, "mobile");
    expect(resolved.props.headline).toBe("Base");
    expect(resolved.styles.paddingY).toBe(2);
  });

  it("skips a breakpoint that has no override object", () => {
    const section = {
      type: "hero",
      variant: "centered",
      styles: { paddingY: 8 },
      responsive: { tablet: { styles: { paddingY: 6 } } },
    };
    // desktop cascade visits mobile (absent) -> tablet -> desktop (absent)
    const resolved = resolveSection(section, "desktop");
    expect(resolved.styles.paddingY).toBe(6);
  });
});
