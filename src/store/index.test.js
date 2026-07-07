import { describe, it, expect } from "vitest";
import store from "./index.js";

describe("store", () => {
  it("wires up the builder, gallery, and ui reducers", () => {
    const state = store.getState();
    expect(state).toHaveProperty("builder");
    expect(state).toHaveProperty("gallery");
    expect(state).toHaveProperty("ui");
  });

  it("can dispatch a plain action without throwing", () => {
    expect(() => store.dispatch({ type: "noop" })).not.toThrow();
  });
});
