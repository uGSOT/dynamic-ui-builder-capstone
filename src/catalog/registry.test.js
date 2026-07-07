import { describe, it, expect } from "vitest";
import {
  buildSectionConfig,
  getVariantEntry,
  COMPONENT_REGISTRY,
} from "./registry.js";

describe("registry helpers", () => {
  it("builds a section config from a known type and variant", () => {
    const variantId = Object.keys(COMPONENT_REGISTRY.hero.variants)[0];
    const config = buildSectionConfig("hero", variantId, "hero-1");
    expect(config).toMatchObject({ id: "hero-1", type: "hero", variant: variantId });
    expect(config.props).toBeTypeOf("object");
    expect(config.styles).toBeTypeOf("object");
  });

  it("derives an id when none is provided", () => {
    const variantId = Object.keys(COMPONENT_REGISTRY.faq.variants)[0];
    const config = buildSectionConfig("faq", variantId);
    expect(config.id).toBe(`faq-${variantId}`);
  });

  it("throws for unknown types and variants", () => {
    expect(() => buildSectionConfig("nope", "x")).toThrow(/Unknown component type/);
    expect(() => buildSectionConfig("hero", "nope")).toThrow(/Unknown variant/);
  });

  it("defaults props and styles when a variant omits them", () => {
    COMPONENT_REGISTRY.faq.variants.__temp__ = { component: () => null };
    try {
      const config = buildSectionConfig("faq", "__temp__", "t1");
      expect(config.props).toEqual({});
      expect(config.styles).toEqual({});
    } finally {
      delete COMPONENT_REGISTRY.faq.variants.__temp__;
    }
  });

  it("returns the variant entry or null", () => {
    const variantId = Object.keys(COMPONENT_REGISTRY.hero.variants)[0];
    expect(getVariantEntry("hero", variantId)).toBeTruthy();
    expect(getVariantEntry("unknown-type", "x")).toBeNull();
  });
});
