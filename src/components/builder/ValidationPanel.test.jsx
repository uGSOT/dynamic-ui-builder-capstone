import { screen } from "@testing-library/react";
import ValidationPanel from "./ValidationPanel.jsx";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";

function builderState(overrides) {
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
  };
}

describe("ValidationPanel", () => {
  it("shows the valid state with no issues", () => {
    renderWithProviders(<ValidationPanel />, {
      preloadedState: builderState(),
    });
    expect(screen.getByText("Configuration is valid")).toBeInTheDocument();
    expect(screen.getByText("No errors or warnings.")).toBeInTheDocument();
  });

  it("renders a parse error", () => {
    renderWithProviders(<ValidationPanel />, {
      preloadedState: builderState({ parseError: "Bad JSON", isValid: false }),
    });
    expect(screen.getByText("Bad JSON")).toBeInTheDocument();
    expect(
      screen.getByText("Resolve issues below to enable preview")
    ).toBeInTheDocument();
  });

  it("renders validation errors and warnings", () => {
    renderWithProviders(<ValidationPanel />, {
      preloadedState: builderState({
        isValid: false,
        validationErrors: [{ path: "pages[0]", message: "boom" }],
        validationWarnings: [{ path: "pages[1]", message: "meh" }],
      }),
    });
    expect(document.body.textContent).toContain("boom");
    expect(document.body.textContent).toContain("meh");
  });
});
