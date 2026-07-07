import { describe, it, expect, beforeEach, vi } from "vitest";
import { readStorage, writeStorage, removeStorage } from "./storage.js";

describe("storage helpers", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("writes and reads back a JSON-serializable value", () => {
    const value = { rawJson: "{}", nested: [1, 2, 3] };
    expect(writeStorage("key", value)).toBe(true);
    expect(readStorage("key")).toEqual(value);
  });

  it("returns the fallback when the key is missing", () => {
    expect(readStorage("missing")).toBeNull();
    expect(readStorage("missing", { default: true })).toEqual({ default: true });
  });

  it("returns the fallback when stored data is not valid JSON", () => {
    localStorage.setItem("corrupt", "{ not json");
    expect(readStorage("corrupt", "fallback")).toBe("fallback");
  });

  it("removes a stored key", () => {
    writeStorage("temp", 42);
    expect(readStorage("temp")).toBe(42);
    expect(removeStorage("temp")).toBe(true);
    expect(readStorage("temp")).toBeNull();
  });

  it("returns false when writing throws (e.g. quota exceeded)", () => {
    const spy = vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceededError");
    });
    expect(writeStorage("k", { a: 1 })).toBe(false);
    spy.mockRestore();
  });

  it("returns false when removing throws", () => {
    const spy = vi.spyOn(localStorage, "removeItem").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    expect(removeStorage("k")).toBe(false);
    spy.mockRestore();
  });
});
