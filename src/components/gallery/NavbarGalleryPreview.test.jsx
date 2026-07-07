import { render, screen, fireEvent } from "@testing-library/react";
import NavbarGalleryPreview from "./NavbarGalleryPreview.jsx";

function StubNavbar({ activeLabel, onNavigate, navLinks = [] }) {
  return (
    <div>
      <span data-testid="active">{activeLabel}</span>
      {navLinks.map((link) => (
        <button key={link.label} onClick={() => onNavigate(link.label)}>
          {link.label}
        </button>
      ))}
    </div>
  );
}

const links = [{ label: "Home" }, { label: "About" }];

describe("NavbarGalleryPreview", () => {
  it("renders the default (non-transparent) layout with the hero after the navbar", () => {
    render(
      <NavbarGalleryPreview
        PreviewComponent={StubNavbar}
        componentProps={{ navLinks: links }}
        variant="default"
        componentKey="k"
      />
    );
    expect(screen.getByTestId("active")).toHaveTextContent("Home");
  });

  it("updates the active label when a nav link is clicked", () => {
    render(
      <NavbarGalleryPreview
        PreviewComponent={StubNavbar}
        componentProps={{ navLinks: links }}
        variant="centered-logo"
        componentKey="k"
      />
    );
    fireEvent.click(screen.getByText("About"));
    expect(screen.getByTestId("active")).toHaveTextContent("About");
  });

  it("renders the transparent-hero overlay layout", () => {
    const { container } = render(
      <NavbarGalleryPreview
        PreviewComponent={StubNavbar}
        componentProps={{ navLinks: links }}
        variant="transparent-hero"
        componentKey="k"
      />
    );
    expect(container.querySelector(".absolute.inset-x-0")).toBeInTheDocument();
  });

  it("falls back to a Home label when there are no nav links", () => {
    render(
      <NavbarGalleryPreview
        PreviewComponent={StubNavbar}
        componentProps={{}}
        variant="default"
        componentKey="k"
      />
    );
    expect(screen.getByTestId("active")).toHaveTextContent("Home");
  });
});
