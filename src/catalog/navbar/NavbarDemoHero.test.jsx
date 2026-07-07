import { render, screen } from "@testing-library/react";
import NavbarDemoHero from "./NavbarDemoHero.jsx";

describe("NavbarDemoHero", () => {
  it("renders the solid variant with a muted background by default", () => {
    const { container } = render(<NavbarDemoHero activeLabel="Pricing" />);
    expect(screen.getByText("Pricing")).toBeInTheDocument();
    expect(container.querySelector("section").className).toContain(
      "bg-surface-muted"
    );
  });

  it("renders the solid variant with a white background", () => {
    const { container } = render(
      <NavbarDemoHero activeLabel="Home" background="white" />
    );
    expect(container.querySelector("section").className).toContain("bg-surface");
  });

  it("renders the overlay variant", () => {
    const { container } = render(
      <NavbarDemoHero activeLabel="Features" overlay />
    );
    expect(screen.getByText("Features")).toBeInTheDocument();
    expect(container.querySelector("section").className).toContain("pt-24");
  });

  it("defaults the active label to Home", () => {
    render(<NavbarDemoHero />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });
});
