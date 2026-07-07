import { describe, it, expect } from "vitest";
import {
  TEMPLATES,
  BLANK_TEMPLATE,
  getTemplateById,
} from "./index.js";
import { validateConfig } from "../utils/validateConfig.js";

describe("templates", () => {
  it("ships the blank template plus three starters", () => {
    expect(TEMPLATES).toHaveLength(4);
    expect(TEMPLATES.map((t) => t.id)).toEqual([
      "blank",
      "saas-landing",
      "dev-tool-launch",
      "ai-waitlist",
    ]);
  });

  it("every template passes config validation with no errors", () => {
    for (const template of TEMPLATES) {
      const result = validateConfig(template.config);
      expect(
        result.errors,
        `${template.id} should have no validation errors`
      ).toEqual([]);
      expect(result.valid).toBe(true);
    }
  });

  it("the blank template has an empty sections array", () => {
    expect(BLANK_TEMPLATE.pages[0].sections).toEqual([]);
  });

  it("starter templates contain multiple sections", () => {
    const starters = TEMPLATES.filter((t) => t.id !== "blank");
    for (const t of starters) {
      expect(t.config.pages[0].sections.length).toBeGreaterThan(1);
    }
  });
});

describe("getTemplateById", () => {
  it("returns the matching template", () => {
    expect(getTemplateById("saas-landing").label).toBe("SaaS Landing");
  });

  it("returns null for an unknown id", () => {
    expect(getTemplateById("nope")).toBeNull();
  });
});
