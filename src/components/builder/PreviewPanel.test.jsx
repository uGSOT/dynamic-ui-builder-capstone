import { screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import PreviewPanel from "./PreviewPanel.jsx";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";
import { buildSectionConfig } from "../../catalog/registry.js";

function state(overrides = {}, viewport = "desktop") {
  return {
    builder: {
      rawJson: "{}",
      siteConfig: null,
      parseError: null,
      validationErrors: [],
      validationWarnings: [],
      isValid: true,
      ...overrides,
    },
    ui: { viewport },
  };
}

const validConfig = {
  pages: [
    { id: "home", path: "/", sections: [buildSectionConfig("hero", "centered", "h1")] },
  ],
};

describe("PreviewPanel", () => {
  it("shows the unavailable message when the config is invalid", () => {
    renderWithProviders(<PreviewPanel />, {
      preloadedState: state({ isValid: false }),
    });
    expect(screen.getByText(/Preview unavailable/)).toBeInTheDocument();
    expect(screen.getByText(/fix validation errors/)).toBeInTheDocument();
  });

  it("renders the live preview and switches viewport", () => {
    const { store } = renderWithProviders(<PreviewPanel />, {
      preloadedState: state({ siteConfig: validConfig }),
    });
    expect(document.querySelector("iframe")).toBeInTheDocument();

    fireEvent.click(screen.getByTitle(/Mobile/));
    expect(store.getState().ui.viewport).toBe("mobile");
  });

  it("opens a clean preview in a new tab", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    renderWithProviders(<PreviewPanel />, {
      preloadedState: state({ siteConfig: validConfig }),
    });
    fireEvent.click(screen.getByText("Open clean site"));
    expect(open).toHaveBeenCalledWith("/preview", "_blank", "noopener,noreferrer");
    open.mockRestore();
  });
});
