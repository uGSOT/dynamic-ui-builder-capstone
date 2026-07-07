import { render, screen, fireEvent, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach } from "vitest";
import PreviewPage from "./index.js";
import { STORAGE_KEYS, SESSION_KEYS } from "../../utils/constants.js";
import { SAAS_LANDING_TEMPLATE } from "../../templates/index.js";

function renderPage() {
  return render(
    <MemoryRouter>
      <PreviewPage />
    </MemoryRouter>
  );
}

const validConfig = {
  meta: { title: "My Site" },
  pages: [{ id: "home", path: "/", sections: SAAS_LANDING_TEMPLATE.pages[0].sections.slice(0, 1) }],
};

describe("PreviewPage", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    document.title = "dynamic-ui-builder";
  });

  it("shows the empty state when there is no saved config", () => {
    renderPage();
    expect(screen.getByText("No site to preview")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Back to Builder/ })
    ).toBeInTheDocument();
  });

  it("renders the site from a preview session and sets the document title", () => {
    sessionStorage.setItem(
      SESSION_KEYS.PREVIEW,
      JSON.stringify({ siteConfig: validConfig })
    );
    renderPage();
    expect(screen.queryByText("No site to preview")).not.toBeInTheDocument();
    expect(document.title).toBe("My Site · Preview");
  });

  it("falls back to the localStorage draft when there is no session", () => {
    localStorage.setItem(
      STORAGE_KEYS.DRAFT,
      JSON.stringify({ rawJson: JSON.stringify({ ...validConfig, meta: {} }) })
    );
    renderPage();
    expect(screen.queryByText("No site to preview")).not.toBeInTheDocument();
    expect(document.title).toBe("Site Preview");
  });

  it("shows the empty state when saved configs fail validation", () => {
    sessionStorage.setItem(
      SESSION_KEYS.PREVIEW,
      JSON.stringify({ siteConfig: { pages: "not-an-array" } })
    );
    localStorage.setItem(
      STORAGE_KEYS.DRAFT,
      JSON.stringify({ rawJson: "{ not valid json" })
    );
    renderPage();
    expect(screen.getByText("No site to preview")).toBeInTheDocument();
  });

  it("updates the viewport on window resize", () => {
    sessionStorage.setItem(
      SESSION_KEYS.PREVIEW,
      JSON.stringify({ siteConfig: validConfig })
    );
    renderPage();
    act(() => {
      window.innerWidth = 500;
      window.dispatchEvent(new Event("resize"));
    });
    expect(screen.queryByText("No site to preview")).not.toBeInTheDocument();
  });
});
