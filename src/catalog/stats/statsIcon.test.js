import { describe, it, expect } from "vitest";
import { resolveStatIcon as resolveA } from "./statsIcon.js";
import { resolveStatIcon as resolveB } from "./statsIcons.js";

describe.each([
  ["statsIcon", resolveA],
  ["statsIcons", resolveB],
])("%s resolveStatIcon", (_name, resolveStatIcon) => {
  it("returns null for an empty name", () => {
    expect(resolveStatIcon()).toBeNull();
    expect(resolveStatIcon("")).toBeNull();
  });

  it("returns a component for a known name (case-insensitive)", () => {
    expect(resolveStatIcon("users")).toBeTruthy();
    expect(resolveStatIcon("UPTIME")).toBeTruthy();
    expect(resolveStatIcon("Rating")).toBeTruthy();
    expect(resolveStatIcon("support")).toBeTruthy();
  });

  it("returns null for an unknown name", () => {
    expect(resolveStatIcon("nope")).toBeNull();
  });
});
