import { describe, it, expect } from "vitest";
import { validateConfig, parseAndValidateJson } from "./validateConfig.js";
import { buildSectionConfig } from "../catalog/registry.js";

function makeConfig(sections = []) {
  return {
    meta: { title: "Test", description: "A test site" },
    pages: [{ id: "home", path: "/", sections }],
  };
}

const validSection = buildSectionConfig("hero", "centered", "hero-1");

describe("validateConfig — schema", () => {
  it("accepts a minimal valid config", () => {
    const result = validateConfig(makeConfig([validSection]));
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.siteConfig).not.toBeNull();
  });

  it("rejects a config without pages", () => {
    const result = validateConfig({ meta: { title: "x" } });
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.siteConfig).toBeNull();
  });

  it("rejects an empty pages array", () => {
    const result = validateConfig({ pages: [] });
    expect(result.valid).toBe(false);
  });

  it("rejects a page missing a path", () => {
    const result = validateConfig({
      pages: [{ id: "home", sections: [] }],
    });
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.path.includes("path"))).toBe(true);
  });
});

describe("validateConfig — section rules", () => {
  it("flags an unknown component type as an error", () => {
    const result = validateConfig(
      makeConfig([{ type: "not-a-type", variant: "whatever" }])
    );
    expect(result.valid).toBe(false);
    expect(
      result.errors.some((e) => e.message.includes("Unknown component type"))
    ).toBe(true);
  });

  it("flags an unknown variant for a known type", () => {
    const result = validateConfig(
      makeConfig([{ type: "hero", variant: "does-not-exist" }])
    );
    expect(result.valid).toBe(false);
    expect(
      result.errors.some((e) => e.message.includes("Unknown variant"))
    ).toBe(true);
  });

  it("warns on undocumented style keys", () => {
    const section = buildSectionConfig("hero", "centered", "hero-1");
    section.styles = { ...section.styles, definitelyNotAStyleKey: 123 };
    const result = validateConfig(makeConfig([section]));
    expect(
      result.warnings.some((w) =>
        w.message.includes("is not documented")
      )
    ).toBe(true);
  });

  it("warns on unknown responsive breakpoints", () => {
    const section = buildSectionConfig("hero", "centered", "hero-1");
    section.responsive = { widescreen: { styles: {} } };
    const result = validateConfig(makeConfig([section]));
    expect(
      result.warnings.some((w) => w.message.includes("Unknown breakpoint"))
    ).toBe(true);
  });

  it("warns on undocumented style keys inside a responsive override", () => {
    const section = buildSectionConfig("hero", "centered", "hero-1");
    section.responsive = {
      mobile: { styles: { notARealStyleKey: 1, paddingY: 4 } },
    };
    const result = validateConfig(makeConfig([section]));
    expect(
      result.warnings.some((w) =>
        w.path.includes("responsive.mobile.styles.notARealStyleKey")
      )
    ).toBe(true);
  });

  it("accepts a section that omits optional styles and responsive", () => {
    const result = validateConfig(
      makeConfig([{ type: "hero", variant: "centered" }])
    );
    expect(result.valid).toBe(true);
  });
});

describe("validateConfig — uniqueness & performance", () => {
  it("errors on duplicate page paths", () => {
    const config = {
      pages: [
        { id: "a", path: "/", sections: [] },
        { id: "b", path: "/", sections: [] },
      ],
    };
    const result = validateConfig(config);
    expect(
      result.errors.some((e) => e.message.includes("Duplicate page path"))
    ).toBe(true);
  });

  it("errors on duplicate section ids within a page", () => {
    const s1 = buildSectionConfig("hero", "centered", "dup");
    const s2 = buildSectionConfig("features", "icon-grid", "dup");
    const result = validateConfig(makeConfig([s1, s2]));
    expect(
      result.errors.some((e) => e.message.includes("Duplicate section id"))
    ).toBe(true);
  });

  it("warns when a page has more than 20 sections", () => {
    const sections = Array.from({ length: 21 }, (_, i) =>
      buildSectionConfig("hero", "centered", `hero-${i}`)
    );
    const result = validateConfig(makeConfig(sections));
    expect(
      result.warnings.some((w) => w.message.includes("consider splitting"))
    ).toBe(true);
  });
});

describe("parseAndValidateJson", () => {
  it("returns a parse error for malformed JSON", () => {
    const result = parseAndValidateJson("{ not valid json ");
    expect(result.parseError).toBeTruthy();
    expect(result.valid).toBe(false);
    expect(result.siteConfig).toBeNull();
  });

  it("parses and validates well-formed JSON", () => {
    const json = JSON.stringify(makeConfig([validSection]));
    const result = parseAndValidateJson(json);
    expect(result.parseError).toBeNull();
    expect(result.valid).toBe(true);
    expect(result.siteConfig.pages[0].sections).toHaveLength(1);
  });
});
