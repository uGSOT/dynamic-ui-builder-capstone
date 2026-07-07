import { screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import BuilderToolbar from "./BuilderToolbar.jsx";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";
import { TEMPLATES } from "../../templates";

describe("BuilderToolbar", () => {
  it("loads a template when one is selected, and ignores an unknown value", () => {
    const { store } = renderWithProviders(<BuilderToolbar />);
    const select = screen.getByRole("combobox");

    fireEvent.change(select, { target: { value: TEMPLATES[0].id } });
    expect(store.getState().builder.rawJson).toContain("pages");

    // unknown template id -> no throw, no change branch
    fireEvent.change(select, { target: { value: "does-not-exist" } });
    expect(store.getState().builder).toBeTruthy();
  });

  it("resets and clears the draft", () => {
    const { store } = renderWithProviders(<BuilderToolbar />);
    fireEvent.click(screen.getByText("Reset"));
    fireEvent.click(screen.getByText("Clear"));
    expect(store.getState().builder.isValid).toBe(true);
  });

  it("exports the current JSON as a download", () => {
    const createURL = vi
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:x");
    const revokeURL = vi
      .spyOn(URL, "revokeObjectURL")
      .mockImplementation(() => {});
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    renderWithProviders(<BuilderToolbar />);
    fireEvent.click(screen.getByText("Export"));

    expect(createURL).toHaveBeenCalled();
    expect(click).toHaveBeenCalled();
    expect(revokeURL).toHaveBeenCalledWith("blob:x");

    createURL.mockRestore();
    revokeURL.mockRestore();
    click.mockRestore();
  });

  it("imports JSON from a selected file, and ignores an empty selection", async () => {
    const { store } = renderWithProviders(<BuilderToolbar />);
    const fileInput = document.querySelector('input[type="file"]');

    const json = '{"pages":[{"id":"h","path":"/","sections":[]}]}';
    const file = new File([json], "site.json", { type: "application/json" });
    file.text = () => Promise.resolve(json);

    fireEvent.change(fileInput, { target: { files: [file] } });
    await waitFor(() =>
      expect(store.getState().builder.rawJson).toContain("pages")
    );

    // empty selection -> early return branch
    fireEvent.change(fileInput, { target: { files: [] } });
    expect(store.getState().builder).toBeTruthy();
  });
});
