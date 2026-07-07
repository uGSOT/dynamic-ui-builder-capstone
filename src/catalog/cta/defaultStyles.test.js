import { describe, it, expect } from "vitest";
import {
  resolvePromoStyles,
  pickStyleSchema,
  PROMO_STYLE_DEFAULTS,
} from "./defaultStyles.js";

const ALL_INVALID = {
  background: "nope",
  paddingY: 999,
  paddingX: 999,
  headingColor: "nope",
  headingSize: "nope",
  headingWeight: "nope",
  subheadingColor: "nope",
  subheadingSize: "nope",
  subheadingWeight: "nope",
  cardBg: "nope",
  cardBorder: "nope",
  cardBorderColor: "nope",
  cardRadius: "nope",
  cardShadow: "nope",
  primaryButtonColor: "nope",
  secondaryButtonColor: "nope",
  imageRadius: "nope",
  imagePosition: null,
};

describe("resolvePromoStyles", () => {
  it("resolves valid default tokens (left-hand branches)", () => {
    const r = resolvePromoStyles({});
    expect(r.sectionClass).toContain("py-12");
    expect(r.headingClass).toBeTruthy();
    expect(r.subheadingClass).toBeTruthy();
    expect(r.cardClass).toBeTruthy();
    expect(r.primaryBtnClass).toContain("text-white");
    expect(r.secondaryBtnClass).toBeTruthy();
    expect(r.imageWrapClass).toBeTruthy();
    expect(r.inputClass).toBeTruthy();
    expect(r.imagePosition).toBe("right");
  });

  it("falls back for every invalid token (right-hand branches)", () => {
    const r = resolvePromoStyles(ALL_INVALID);
    expect(r.sectionClass).toContain("py-12");
    expect(r.sectionClass).toContain("px-6");
    expect(r.imagePosition).toBe("right");
    expect(r.primaryBtnClass).toContain("hover:bg-[#c40810]");
    expect(r.secondaryBtnClass).toContain("hover:bg-gray-50");
  });

  it("resolves a valid non-default image position", () => {
    expect(resolvePromoStyles({ imagePosition: "left" }).imagePosition).toBe(
      "left"
    );
  });

  it("exposes the promo defaults", () => {
    expect(PROMO_STYLE_DEFAULTS.background).toBe("white");
  });
});

describe("pickStyleSchema", () => {
  it("filters to the requested keys and overrides defaults", () => {
    const schema = pickStyleSchema(["background", "paddingY"], {
      background: "muted",
    });
    expect(schema).toHaveLength(2);
    const bg = schema.find((e) => e.name === "background");
    // overridden default
    expect(bg.default).toBe("muted");
    const py = schema.find((e) => e.name === "paddingY");
    // no override -> keeps schema default
    expect(py.default).toBe(12);
  });

  it("uses an empty override map by default", () => {
    const schema = pickStyleSchema(["background"]);
    expect(schema[0].default).toBe("white");
  });
});
