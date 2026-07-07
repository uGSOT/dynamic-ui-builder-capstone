import { screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("@monaco-editor/react", () => ({
  default: ({ value, onChange }) => (
    <textarea
      data-testid="monaco"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  ),
}));

import GalleryPage from "./index.js";
import { renderWithProviders } from "../../test/renderWithProviders.jsx";
import { COMPONENT_REGISTRY, buildSectionConfig } from "../../catalog/registry.js";

describe("GalleryPage", () => {
  it("renders the default FAQ component gallery", () => {
    renderWithProviders(<GalleryPage />);
    expect(
      screen.getByRole("heading", { name: "Component Gallery" })
    ).toBeInTheDocument();
    expect(screen.getByText("Live Preview")).toBeInTheDocument();
  });

  it("selects a new component type and its first variant", () => {
    renderWithProviders(<GalleryPage />);
    fireEvent.click(screen.getByRole("button", { name: /Hero/ }));
    expect(screen.getByText(/hero \//)).toBeInTheDocument();
  });

  it("selects a different variant of the current type", () => {
    renderWithProviders(<GalleryPage />);
    const variantIds = Object.keys(COMPONENT_REGISTRY.faq.variants);
    const second = COMPONENT_REGISTRY.faq.variants[variantIds[1]];
    fireEvent.click(screen.getByText(second.name));
    expect(screen.getByText(`faq / ${variantIds[1]}`)).toBeInTheDocument();
  });

  it("syncs type and variant when the JSON editor changes them", () => {
    renderWithProviders(<GalleryPage />);
    const heroVariant = Object.keys(COMPONENT_REGISTRY.hero.variants)[0];
    const next = buildSectionConfig("hero", heroVariant, "hero-x");
    fireEvent.change(screen.getByTestId("monaco"), {
      target: { value: JSON.stringify(next) },
    });
    expect(screen.getByText(`hero / ${heroVariant}`)).toBeInTheDocument();
  });

  it("keeps the selection when the edited JSON has the same type and variant", () => {
    renderWithProviders(<GalleryPage />);
    const same = buildSectionConfig("faq", "accordion-single", "faq-x");
    same.props = { ...same.props, heading: "Edited" };
    fireEvent.change(screen.getByTestId("monaco"), {
      target: { value: JSON.stringify(same) },
    });
    expect(screen.getByText("faq / accordion-single")).toBeInTheDocument();
  });

});
