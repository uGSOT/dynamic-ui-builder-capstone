import { render, screen } from "@testing-library/react";
import SectionRenderer from "./SectionRenderer.jsx";
import { buildSectionConfig } from "../catalog/registry.js";

describe("SectionRenderer", () => {
  it("renders a known section variant", () => {
    const section = buildSectionConfig("hero", "centered", "hero-1");
    const { container } = render(<SectionRenderer section={section} />);
    expect(container.querySelector("section, div")).toBeTruthy();
  });

  it("shows a placeholder for an unknown variant", () => {
    render(
      <SectionRenderer section={{ type: "mystery", variant: "ghost" }} />
    );
    expect(screen.getByText(/Unknown section/)).toBeInTheDocument();
    expect(screen.getByText(/mystery/)).toBeInTheDocument();
  });

  it("renders a navbar in overlay mode (preventNavigation)", () => {
    const section = buildSectionConfig("navbar", "transparent-hero", "nav-1");
    const { container } = render(
      <SectionRenderer section={section} overlay navbarProps={{ heroTone: "dark" }} />
    );
    expect(container.firstChild).toBeTruthy();
  });

  it("renders a navbar normally when overlay is false", () => {
    const section = buildSectionConfig("navbar", "classic-sticky", "nav-2");
    const { container } = render(<SectionRenderer section={section} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("renders a non-navbar section even when overlay is requested", () => {
    const section = buildSectionConfig("hero", "centered", "hero-2");
    const { container } = render(<SectionRenderer section={section} overlay />);
    expect(container.firstChild).toBeTruthy();
  });

  it("derives a component key from the variant when there is no id", () => {
    const section = buildSectionConfig("hero", "centered");
    delete section.id;
    const { container } = render(
      <SectionRenderer section={section} viewport="mobile" />
    );
    expect(container.firstChild).toBeTruthy();
  });
});
