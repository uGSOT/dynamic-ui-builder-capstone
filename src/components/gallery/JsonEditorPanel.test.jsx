import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";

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

import JsonEditorPanel from "./JsonEditorPanel.jsx";

const sectionConfig = { type: "hero", variant: "centered", id: "h1" };

describe("JsonEditorPanel", () => {
  it("syncs valid edits to the parent", () => {
    const onConfigChange = vi.fn();
    render(
      <JsonEditorPanel
        sectionConfig={sectionConfig}
        onConfigChange={onConfigChange}
      />
    );
    const editor = screen.getByTestId("monaco");
    fireEvent.change(editor, { target: { value: '{"type":"faq"}' } });
    expect(onConfigChange).toHaveBeenCalledWith({ type: "faq" });
  });

  it("shows a parse error for invalid JSON", () => {
    render(
      <JsonEditorPanel sectionConfig={sectionConfig} onConfigChange={() => {}} />
    );
    fireEvent.change(screen.getByTestId("monaco"), {
      target: { value: "{ not json" },
    });
    expect(screen.getByText(/Invalid JSON/)).toBeInTheDocument();
  });

  it("handles a null value from the editor", () => {
    const onConfigChange = vi.fn();
    render(
      <JsonEditorPanel
        sectionConfig={sectionConfig}
        onConfigChange={onConfigChange}
      />
    );
    fireEvent.click(screen.getByTestId("emit-null"));
    expect(screen.getByText(/Invalid JSON/)).toBeInTheDocument();
  });

  it("copies the JSON to the clipboard and resets after a delay", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(
      <JsonEditorPanel sectionConfig={sectionConfig} onConfigChange={() => {}} />
    );
    fireEvent.click(screen.getByText("Copy JSON"));
    expect(await screen.findByText("Copied")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(
      JSON.stringify(sectionConfig, null, 2)
    );
    await waitFor(
      () => expect(screen.getByText("Copy JSON")).toBeInTheDocument(),
      { timeout: 2500 }
    );
  });

  it("stays un-copied when the clipboard write fails", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(
      <JsonEditorPanel sectionConfig={sectionConfig} onConfigChange={() => {}} />
    );
    fireEvent.click(screen.getByText("Copy JSON"));
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.getByText("Copy JSON")).toBeInTheDocument();
  });
});
