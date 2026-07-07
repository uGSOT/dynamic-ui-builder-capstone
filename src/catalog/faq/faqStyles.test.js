import { describe, it, expect } from "vitest";
import {
  resolveFaqStyles,
  FAQ_STYLE_DEFAULTS,
  FAQ_STYLE_PROP_SCHEMA,
} from "./faqStyles.js";

describe("resolveFaqStyles", () => {
  it("resolves valid default tokens", () => {
    const r = resolveFaqStyles({});
    expect(r.sectionClass).toContain("py-");
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.questionClass).toBeTruthy();
    expect(r.answerClass).toBeTruthy();
    expect(r.borderClass).toBeTruthy();
    expect(r.accentClass).toBeTruthy();
    expect(r.categoryClass).toBeTruthy();
    expect(r.categoryBorderClass).toBeTruthy();
    expect(r.headingAlign).toBe("center");
  });

  it("falls back for every invalid token", () => {
    const r = resolveFaqStyles({
      background: "nope",
      paddingY: 999,
      headingColor: "nope",
      headingSize: "nope",
      headingWeight: "nope",
      headingAlign: undefined,
      subheadingColor: "nope",
      subheadingSize: "nope",
      subheadingWeight: "nope",
      questionColor: "nope",
      questionSize: "nope",
      questionWeight: "nope",
      answerColor: "nope",
      answerSize: "nope",
      borderColor: "nope",
      categoryColor: "nope",
      categoryBorder: "nope",
      accentColor: "nope",
    });
    expect(r.sectionClass).toContain("py-12");
    expect(r.headingAlign).toBe("center");
  });

  it("supports left/right heading alignment overrides", () => {
    expect(resolveFaqStyles({ headingAlign: "left" }).headingAlign).toBe("left");
    expect(resolveFaqStyles({ headingAlign: "right" }).headingAlign).toBe(
      "right"
    );
  });

  it("exposes defaults and schema", () => {
    expect(FAQ_STYLE_DEFAULTS.background).toBe("white");
    expect(Array.isArray(FAQ_STYLE_PROP_SCHEMA)).toBe(true);
  });
});
