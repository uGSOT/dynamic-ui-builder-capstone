import { render, screen } from "@testing-library/react";
import ComponentPreview from "./ComponentPreview.jsx";
import { buildSectionConfig, COMPONENT_REGISTRY } from "../../catalog/registry.js";

const firstVariant = (type) => Object.keys(COMPONENT_REGISTRY[type].variants)[0];

describe("ComponentPreview", () => {
  it("shows a placeholder for an unknown variant", () => {
    render(
      <ComponentPreview
        sectionConfig={{ type: "hero", variant: "nope", id: "x" }}
      />
    );
    expect(
      screen.getByText(/Select a valid component variant/)
    ).toBeInTheDocument();
  });

  it("renders a non-navbar variant preview", () => {
    const heroVariant = firstVariant("hero");
    const config = buildSectionConfig("hero", heroVariant, "hero-1");
    render(<ComponentPreview sectionConfig={config} />);
    expect(screen.getByText("Live Preview")).toBeInTheDocument();
    expect(screen.getByText(`hero / ${heroVariant}`)).toBeInTheDocument();
  });

  it("defaults props and styles when the config omits them", () => {
    const heroVariant = firstVariant("hero");
    render(
      <ComponentPreview
        sectionConfig={{ type: "hero", variant: heroVariant, id: "hero-2" }}
      />
    );
    expect(screen.getByText("Live Preview")).toBeInTheDocument();
  });

  it("renders a navbar variant with the interactive hint", () => {
    const navVariant = firstVariant("navbar");
    const config = buildSectionConfig("navbar", navVariant, "nav-1");
    render(<ComponentPreview sectionConfig={config} />);
    expect(
      screen.getByText(/click nav links to switch hero section/)
    ).toBeInTheDocument();
  });
});
