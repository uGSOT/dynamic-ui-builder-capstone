import { describe, it, expect, beforeEach } from "vitest";
import { readSession, writeSession } from "./sessionStorage.js";

describe("session storage helpers", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("writes and reads back a JSON-serializable value", () => {
    expect(writeSession("k", { a: 1 })).toBe(true);
    expect(readSession("k")).toEqual({ a: 1 });
  });

  it("returns the fallback when the key is missing", () => {
    expect(readSession("missing")).toBeNull();
    expect(readSession("missing", "fb")).toBe("fb");
  });

  it("returns the fallback when stored data is not valid JSON", () => {
    sessionStorage.setItem("corrupt", "{ nope");
    expect(readSession("corrupt", "fb")).toBe("fb");
  });

  it("returns false when writing throws", () => {
    const original = globalThis.sessionStorage;
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      value: {
        setItem: () => {
          throw new Error("QuotaExceededError");
        },
      },
    });
    expect(writeSession("k", { a: 1 })).toBe(false);
    Object.defineProperty(globalThis, "sessionStorage", {
      configurable: true,
      value: original,
    });
  });
});
