import { screen } from "@testing-library/react";
import HomePage from "./index.js";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";

describe("HomePage", () => {
  it("renders the hero and section headings", () => {
    renderWithProviders(<HomePage />);
    expect(
      screen.getByRole("heading", { name: /Build startup websites/ })
    ).toBeInTheDocument();
    expect(screen.getByText(/Gallery → JSON → Builder/)).toBeInTheDocument();
    expect(screen.getByText(/Starter templates included/)).toBeInTheDocument();
  });
});
