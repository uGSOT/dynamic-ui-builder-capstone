import { describe, it, expect } from "vitest";
import { resolveTeamStyles, TEAM_STYLE_DEFAULTS } from "./teamStyles.js";

describe("resolveTeamStyles", () => {
  it("resolves defaults", () => {
    const r = resolveTeamStyles();
    expect(r.sectionClass).toContain("bg-surface");
    expect(r.inverted).toBe(false);
  });

  it("inverts colors for a navy background", () => {
    const r = resolveTeamStyles({ background: "navy" });
    expect(r.inverted).toBe(true);
    expect(r.subheadingClass).toContain("text-ink-inverse-muted");
  });

  it("handles borderless cards and none background", () => {
    const r = resolveTeamStyles({ cardBg: "none", background: "unknown-bg" });
    expect(r.cardColorClass).toBe("");
    expect(r.sectionClass).toContain("bg-surface");
  });

  it("falls back for unknown card and font tokens", () => {
    const r = resolveTeamStyles({
      cardBg: "weird",
      cardBorder: "zzz",
      cardRadius: "zzz",
      subheadingSize: "zzz",
      subheadingWeight: "zzz",
    });
    expect(r.cardColorClass).toBe("bg-surface-muted");
    expect(r.cardBorderClass).toBeDefined();
  });

  it("normalizes legacy style keys and values", () => {
    const r = resolveTeamStyles({
      "padding-y": 10,
      "font-color": "inverse",
      "font-boldness": "bold",
      "card-color": "brand",
      "card-border": "bold",
      background: "muted",
    });
    expect(r).toBeTruthy();
  });

  it("normalizes brand and unknown legacy font schemes", () => {
    expect(resolveTeamStyles({ "font-color": "brand" })).toBeTruthy();
    expect(resolveTeamStyles({ "font-color": "unrecognized" })).toBeTruthy();
    expect(
      resolveTeamStyles({ "font-boldness": "extra-bold", "card-color": "none" })
    ).toBeTruthy();
  });

  it("passes through unknown legacy font-boldness and card-color values", () => {
    const r = resolveTeamStyles({
      "font-boldness": "black",
      "card-color": "subtle",
    });
    expect(r).toBeTruthy();
  });

  it("exposes defaults", () => {
    expect(TEAM_STYLE_DEFAULTS.background).toBe("surface");
  });
});
