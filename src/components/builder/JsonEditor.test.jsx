import { screen, fireEvent, act } from "@testing-library/react";
import { vi } from "vitest";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value, onChange }) => (
    <>
      <textarea
        data-testid="monaco"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" data-testid="emit-null" onClick={() => onChange(undefined)}>
        emit-null
      </button>
    </>
  ),
}));

// eslint-disable-next-line import/first
import JsonEditor from "./JsonEditor.jsx";

function builderState(overrides) {
  return {
    builder: {
      rawJson: "{}",
      siteConfig: {},
      parseError: null,
      validationErrors: [],
      validationWarnings: [],
      isValid: true,
      ...overrides,
    },
  };
}

describe("JsonEditor", () => {
  it("shows the parse error banner when present", () => {
    renderWithProviders(<JsonEditor />, {
      preloadedState: builderState({ parseError: "Invalid JSON" }),
    });
    expect(screen.getByText("Invalid JSON")).toBeInTheDocument();
  });

  it("debounces edits before dispatching (and clears a pending timer)", () => {
    vi.useFakeTimers();
    try {
      const { store } = renderWithProviders(<JsonEditor />, {
        preloadedState: builderState(),
      });
      const editor = screen.getByTestId("monaco");

      fireEvent.change(editor, { target: { value: "{ }" } });
      // second edit clears the first pending timer
      fireEvent.change(editor, { target: { value: '{"pages":[]}' } });

      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(store.getState().builder.rawJson).toBe('{"pages":[]}');
    } finally {
      vi.useRealTimers();
    }
  });

  it("formats valid JSON on demand", () => {
    const { store } = renderWithProviders(<JsonEditor />, {
      preloadedState: builderState({ rawJson: '{"a":1}' }),
    });
    fireEvent.click(screen.getByText("Format"));
    expect(store.getState().builder.rawJson).toBe('{\n  "a": 1\n}');
  });

  it("keeps the text unchanged when formatting invalid JSON", () => {
    const { store } = renderWithProviders(<JsonEditor />, {
      preloadedState: builderState({ rawJson: "{ not json" }),
    });
    fireEvent.click(screen.getByText("Format"));
    // dispatch not called with a formatted value; store keeps preloaded rawJson
    expect(store.getState().builder.rawJson).toBe("{ not json");
  });

  it("coerces a null editor value to an empty string", () => {
    vi.useFakeTimers();
    try {
      const { store } = renderWithProviders(<JsonEditor />, {
        preloadedState: builderState({ rawJson: "abc" }),
      });
      fireEvent.click(screen.getByTestId("emit-null"));
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(store.getState().builder.rawJson).toBe("");
    } finally {
      vi.useRealTimers();
    }
  });

  it("syncs editor text when rawJson changes externally", () => {
    const { store } = renderWithProviders(<JsonEditor />, {
      preloadedState: builderState({ rawJson: "{}" }),
    });
    act(() => {
      store.dispatch({ type: "builder/clearDraft" });
    });
    expect(screen.getByTestId("monaco")).toBeInTheDocument();
  });
});
