import { describe, it, expect, beforeEach } from "vitest";
import reducer, { setViewport } from "./uiSlice.js";
import { readStorage } from "../utils/storage.js";
import { STORAGE_KEYS } from "../utils/constants.js";

function baseState() {
  return reducer(undefined, { type: "@@INIT" });
}

describe("uiSlice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("defaults to a known viewport", () => {
    const state = baseState();
    expect(["mobile", "tablet", "desktop"]).toContain(state.viewport);
  });

  it("setViewport accepts a valid preset", () => {
    const state = reducer(baseState(), setViewport("mobile"));
    expect(state.viewport).toBe("mobile");
  });

  it("setViewport falls back to desktop for an invalid preset", () => {
    const state = reducer(baseState(), setViewport("hologram"));
    expect(state.viewport).toBe("desktop");
  });

  it("persists the chosen viewport to localStorage", () => {
    reducer(baseState(), setViewport("tablet"));
    expect(readStorage(STORAGE_KEYS.PREFERENCES)).toEqual({ viewport: "tablet" });
  });
});
