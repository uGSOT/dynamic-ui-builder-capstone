import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AppHeader from "./AppHeader.jsx";

function renderAt(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppHeader />
    </MemoryRouter>
  );
}

describe("AppHeader", () => {
  it("renders the brand wordmark", () => {
    renderAt();
    expect(screen.getByText("UI Builder")).toBeInTheDocument();
  });

  it("renders every top-level navigation link", () => {
    renderAt();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Gallery" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Builder" })).toBeInTheDocument();
  });

  it("points navigation links at the correct routes", () => {
    renderAt();
    expect(screen.getByRole("link", { name: "Gallery" })).toHaveAttribute(
      "href",
      "/gallery"
    );
    expect(screen.getByRole("link", { name: "Builder" })).toHaveAttribute(
      "href",
      "/builder"
    );
  });

  it("marks the active route with the active styling", () => {
    renderAt("/gallery");
    const galleryLink = screen.getByRole("link", { name: "Gallery" });
    expect(galleryLink.className).toContain("text-brand");
  });
});
