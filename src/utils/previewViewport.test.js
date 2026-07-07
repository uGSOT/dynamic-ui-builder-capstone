import { describe, it, expect } from "vitest";
import {
  VIEWPORT_PRESETS,
  DEFAULT_VIEWPORT,
  widthToBreakpoint,
  getPreset,
} from "./previewViewport.js";

describe("widthToBreakpoint", () => {
  it("maps narrow widths to mobile", () => {
    expect(widthToBreakpoint(0)).toBe("mobile");
    expect(widthToBreakpoint(500)).toBe("mobile");
    expect(widthToBreakpoint(767)).toBe("mobile");
  });

  it("maps mid widths to tablet", () => {
    expect(widthToBreakpoint(768)).toBe("tablet");
    expect(widthToBreakpoint(1000)).toBe("tablet");
    expect(widthToBreakpoint(1023)).toBe("tablet");
  });

  it("maps wide widths to desktop", () => {
    expect(widthToBreakpoint(1024)).toBe("desktop");
    expect(widthToBreakpoint(1920)).toBe("desktop");
  });
});

describe("getPreset", () => {
  it("returns the requested preset", () => {
    expect(getPreset("mobile")).toBe(VIEWPORT_PRESETS.mobile);
    expect(getPreset("tablet")).toBe(VIEWPORT_PRESETS.tablet);
  });

  it("falls back to desktop for an unknown preset id", () => {
    expect(getPreset("foldable")).toBe(VIEWPORT_PRESETS.desktop);
    expect(getPreset(undefined)).toBe(VIEWPORT_PRESETS.desktop);
  });
});

describe("VIEWPORT_PRESETS", () => {
  it("defines mobile, tablet, and desktop presets with dimensions", () => {
    for (const id of ["mobile", "tablet", "desktop"]) {
      expect(VIEWPORT_PRESETS[id].breakpoint).toBe(id);
      expect(VIEWPORT_PRESETS[id].width).toBeGreaterThan(0);
      expect(VIEWPORT_PRESETS[id].height).toBeGreaterThan(0);
    }
  });

  it("exposes desktop as the default viewport", () => {
    expect(DEFAULT_VIEWPORT).toBe("desktop");
    expect(VIEWPORT_PRESETS[DEFAULT_VIEWPORT]).toBeDefined();
  });
});
