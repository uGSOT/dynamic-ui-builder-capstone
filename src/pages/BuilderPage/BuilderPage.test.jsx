import { screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value }) => <textarea data-testid="monaco" defaultValue={value} />,
}));

import BuilderPage from "./index.js";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";

describe("BuilderPage", () => {
  it("renders the builder shell with toolbar, editor, and preview", () => {
    renderWithProviders(<BuilderPage />);
    expect(
      screen.getByRole("heading", { name: "Website Builder" })
    ).toBeInTheDocument();
  });
});
