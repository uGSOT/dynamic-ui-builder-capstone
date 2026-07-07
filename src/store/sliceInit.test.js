import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { STORAGE_KEYS } from "../utils/constants.js";

// These tests exercise the module-initialization branches that read persisted
// state at import time, so each dynamically imports a fresh module instance.

describe("builderSlice init", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });
  afterEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it("restores rawJson from a saved draft on load", async () => {
    const raw = '{\n  "pages": []\n}';
    localStorage.setItem(STORAGE_KEYS.DRAFT, JSON.stringify({ rawJson: raw }));

    const mod = await import("./builderSlice.js");
    const state = mod.default(undefined, { type: "@@INIT" });
    expect(state.rawJson).toBe(raw);
  });

  it("falls back to the blank template when no draft is saved", async () => {
    const mod = await import("./builderSlice.js");
    const state = mod.default(undefined, { type: "@@INIT" });
    expect(state.rawJson).toContain("pages");
  });
});

describe("uiSlice init", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });
  afterEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it("restores a valid saved viewport preference", async () => {
    localStorage.setItem(
      STORAGE_KEYS.PREFERENCES,
      JSON.stringify({ viewport: "mobile" })
    );
    const mod = await import("./uiSlice.js");
    const state = mod.default(undefined, { type: "@@INIT" });
    expect(state.viewport).toBe("mobile");
  });

  it("ignores an invalid saved viewport preference", async () => {
    localStorage.setItem(
      STORAGE_KEYS.PREFERENCES,
      JSON.stringify({ viewport: "hologram" })
    );
    const mod = await import("./uiSlice.js");
    const state = mod.default(undefined, { type: "@@INIT" });
    expect(state.viewport).toBe("desktop");
  });
});
