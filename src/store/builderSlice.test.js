import { describe, it, expect, beforeEach } from "vitest";
import reducer, {
  setRawJson,
  loadTemplate,
  resetBuilder,
  clearDraft,
} from "./builderSlice.js";
import { BLANK_TEMPLATE, SAAS_LANDING_TEMPLATE } from "../templates/index.js";
import { readStorage } from "../utils/storage.js";
import { STORAGE_KEYS } from "../utils/constants.js";

function baseState() {
  return reducer(undefined, { type: "@@INIT" });
}

describe("builderSlice", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("produces a valid initial state", () => {
    const state = baseState();
    expect(state).toHaveProperty("rawJson");
    expect(state).toHaveProperty("siteConfig");
    expect(state).toHaveProperty("validationErrors");
    expect(typeof state.isValid).toBe("boolean");
  });

  it("setRawJson with valid JSON updates config and marks valid", () => {
    const json = JSON.stringify(SAAS_LANDING_TEMPLATE);
    const state = reducer(baseState(), setRawJson(json));
    expect(state.rawJson).toBe(json);
    expect(state.parseError).toBeNull();
    expect(state.isValid).toBe(true);
    expect(state.siteConfig).not.toBeNull();
  });

  it("setRawJson with malformed JSON sets a parse error and isValid false", () => {
    const state = reducer(baseState(), setRawJson("{ broken"));
    expect(state.parseError).toBeTruthy();
    expect(state.isValid).toBe(false);
    expect(state.siteConfig).toBeNull();
  });

  it("setRawJson persists the draft to localStorage", () => {
    const json = JSON.stringify(BLANK_TEMPLATE);
    reducer(baseState(), setRawJson(json));
    expect(readStorage(STORAGE_KEYS.DRAFT)).toEqual({ rawJson: json });
  });

  it("loadTemplate serializes the config and validates it", () => {
    const state = reducer(baseState(), loadTemplate(SAAS_LANDING_TEMPLATE));
    expect(state.isValid).toBe(true);
    expect(JSON.parse(state.rawJson).pages[0].sections.length).toBeGreaterThan(0);
  });

  it("resetBuilder restores the blank template", () => {
    const dirty = reducer(baseState(), loadTemplate(SAAS_LANDING_TEMPLATE));
    const state = reducer(dirty, resetBuilder());
    expect(JSON.parse(state.rawJson)).toEqual(BLANK_TEMPLATE);
    expect(state.isValid).toBe(true);
  });

  it("clearDraft resets to a valid blank state with no errors", () => {
    const dirty = reducer(baseState(), setRawJson("{ broken"));
    const state = reducer(dirty, clearDraft());
    expect(state.parseError).toBeNull();
    expect(state.validationErrors).toEqual([]);
    expect(state.isValid).toBe(true);
    expect(state.siteConfig).toEqual(BLANK_TEMPLATE);
  });
});
