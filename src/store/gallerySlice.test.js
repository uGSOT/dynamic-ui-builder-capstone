import { describe, it, expect } from "vitest";
import reducer, {
  initPlayground,
  setVariant,
  updateProps,
  updateStyles,
} from "./gallerySlice.js";

function baseState() {
  return reducer(undefined, { type: "@@INIT" });
}

describe("gallerySlice", () => {
  it("has a null initial state", () => {
    const state = baseState();
    expect(state).toEqual({
      type: null,
      variant: null,
      sectionId: null,
      props: {},
      styles: {},
      responsive: {},
    });
  });

  it("initPlayground populates from the payload", () => {
    const state = reducer(
      baseState(),
      initPlayground({
        type: "hero",
        variant: "centered",
        sectionId: "hero-1",
        props: { heading: "Hi" },
        styles: { paddingY: 8 },
        responsive: { mobile: { styles: { paddingY: 4 } } },
      })
    );
    expect(state.type).toBe("hero");
    expect(state.variant).toBe("centered");
    expect(state.sectionId).toBe("hero-1");
    expect(state.props).toEqual({ heading: "Hi" });
    expect(state.styles).toEqual({ paddingY: 8 });
    expect(state.responsive).toEqual({ mobile: { styles: { paddingY: 4 } } });
  });

  it("initPlayground defaults props/styles/responsive to empty objects when omitted", () => {
    const state = reducer(
      baseState(),
      initPlayground({ type: "hero", variant: "centered", sectionId: "x" })
    );
    expect(state.props).toEqual({});
    expect(state.styles).toEqual({});
    expect(state.responsive).toEqual({});
  });

  it("setVariant updates the variant", () => {
    const state = reducer(baseState(), setVariant("split-image-left"));
    expect(state.variant).toBe("split-image-left");
  });

  it("updateProps merges into existing props", () => {
    const seeded = reducer(
      baseState(),
      initPlayground({
        type: "hero",
        variant: "centered",
        sectionId: "x",
        props: { a: 1 },
      })
    );
    const state = reducer(seeded, updateProps({ b: 2 }));
    expect(state.props).toEqual({ a: 1, b: 2 });
  });

  it("updateStyles merges into existing styles", () => {
    const seeded = reducer(
      baseState(),
      initPlayground({
        type: "hero",
        variant: "centered",
        sectionId: "x",
        styles: { paddingY: 8 },
      })
    );
    const state = reducer(seeded, updateStyles({ background: "muted" }));
    expect(state.styles).toEqual({ paddingY: 8, background: "muted" });
  });
});
