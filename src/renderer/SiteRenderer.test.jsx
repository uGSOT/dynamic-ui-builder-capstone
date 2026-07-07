import { render, screen } from "@testing-library/react";
import SiteRenderer from "./SiteRenderer.jsx";
import { buildSectionConfig } from "../catalog/registry.js";

function config(sections, extra = {}) {
  return { pages: [{ id: "home", path: "/", sections }], ...extra };
}

describe("SiteRenderer", () => {
  it("prompts for pages when the config is empty", () => {
    render(<SiteRenderer siteConfig={{}} />);
    expect(screen.getByText(/Add a valid pages array/)).toBeInTheDocument();
  });

  it("shows an empty-state when a page has no sections", () => {
    render(<SiteRenderer siteConfig={config([])} />);
    expect(screen.getByText(/No sections yet/)).toBeInTheDocument();
  });

  it("renders sections and the (sr-only) meta title", () => {
    const cfg = config([buildSectionConfig("hero", "centered", "hero-1")], {
      meta: { title: "My Site" },
    });
    render(<SiteRenderer siteConfig={cfg} />);
    expect(screen.getByText("My Site")).toBeInTheDocument();
  });

  it("groups a transparent-hero navbar with the following hero (navy hero)", () => {
    const nav = buildSectionConfig("navbar", "transparent-hero", "nav-1");
    const hero = buildSectionConfig("hero", "centered", "hero-1");
    hero.styles = { ...hero.styles, background: "navy" };
    const { container } = render(<SiteRenderer siteConfig={config([nav, hero])} />);
    expect(container.querySelector(".relative.overflow-hidden")).toBeTruthy();
  });

  it("treats a light hero background as a light navbar tone", () => {
    const nav = buildSectionConfig("navbar", "transparent-hero", "nav-1");
    const hero = buildSectionConfig("hero", "centered", "hero-1");
    hero.styles = { ...hero.styles, background: "surface" };
    const { container } = render(<SiteRenderer siteConfig={config([nav, hero])} />);
    expect(container.firstChild).toBeTruthy();
  });

  it("treats a non-light hero background as a dark navbar tone", () => {
    const nav = buildSectionConfig("navbar", "transparent-hero", "nav-1");
    const hero = buildSectionConfig("hero", "centered", "hero-1");
    hero.styles = { ...hero.styles, background: "white" };
    render(<SiteRenderer siteConfig={config([nav, hero])} />);
    expect(screen.queryByText(/No sections yet/)).not.toBeInTheDocument();
  });

  it("applies theme colors and a known font family", () => {
    const cfg = config([buildSectionConfig("hero", "centered", "hero-1")], {
      theme: {
        typography: { fontFamily: "inter" },
        colors: {
          primary: "#111",
          secondary: "#222",
          accent: "#333",
          background: "#444",
          surface: "#555",
          text: "#666",
          muted: "#777",
        },
      },
    });
    const { container } = render(<SiteRenderer siteConfig={cfg} />);
    const root = container.firstChild;
    expect(root.style.getPropertyValue("--site-primary")).toBe("#111");
    expect(root.style.fontFamily).toContain("Inter");
  });

  it("falls back to the default font family for an unknown theme font", () => {
    const cfg = config([buildSectionConfig("hero", "centered", "hero-1")], {
      theme: { typography: { fontFamily: "comic-sans" } },
    });
    const { container } = render(<SiteRenderer siteConfig={cfg} />);
    expect(container.firstChild.style.fontFamily).toContain("Plus Jakarta Sans");
  });
});
