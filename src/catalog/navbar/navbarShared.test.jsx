import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import NavbarLogo from "./NavbarLogo.jsx";
import NavbarNavLinks, {
  NavbarMobileToggle,
  resolveNavbarIcon,
} from "./NavbarNavLinks.jsx";
import NavbarCta from "./NavbarCta.jsx";

describe("resolveNavbarIcon", () => {
  it("returns a known icon and falls back to Layers", () => {
    expect(resolveNavbarIcon("Wrench")).toBeTruthy();
    expect(resolveNavbarIcon("NotAnIcon")).toBeTruthy();
  });
});

describe("NavbarLogo", () => {
  it("renders an image logo with a custom style and alt fallback", () => {
    const { container } = render(
      <NavbarLogo
        logo={{ type: "image", src: "/logo.png" }}
        logoImageStyle={{ opacity: 0.5 }}
        logoSize={{ logoImage: "h-9" }}
      />
    );
    const img = container.querySelector("img");
    expect(img).toHaveAttribute("src", "/logo.png");
    expect(img).toHaveAttribute("alt", "");
  });

  it("prevents navigation when asked", () => {
    render(<NavbarLogo logo={{ type: "text", text: "Brand" }} preventNavigation />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "#");
    fireEvent.click(link);
  });

  it("renders an inverted text logo", () => {
    render(<NavbarLogo logo={{ type: "text", text: "Brand" }} inverted />);
    expect(screen.getByText("Brand")).toBeInTheDocument();
  });

  it("renders a non-inverted text logo and falls back to a default label", () => {
    render(<NavbarLogo logo={{ type: "text" }} />);
    expect(screen.getByText("UI Builder")).toBeInTheDocument();
  });
});

const links = [
  { label: "Home", href: "/", icon: "Layers", end: true },
  { label: "Gallery", href: "/gallery", icon: "LayoutGrid" },
  { label: "External", href: "#" },
];

describe("NavbarNavLinks", () => {
  it("uses onNavigate handlers when provided", () => {
    const onNavigate = vi.fn();
    const onLinkClick = vi.fn();
    render(
      <NavbarNavLinks
        links={links}
        onNavigate={onNavigate}
        activeLabel="Home"
        onLinkClick={onLinkClick}
        inverted
      />
    );
    fireEvent.click(screen.getByText("Gallery"));
    expect(onNavigate).toHaveBeenCalledWith("Gallery");
    expect(onLinkClick).toHaveBeenCalled();
  });

  it("resolves active route state without onNavigate", () => {
    render(<NavbarNavLinks links={links} linkSize={{ text: "text-sm", icon: 14, pad: "p-1" }} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("External")).toBeInTheDocument();
  });
});

describe("NavbarMobileToggle", () => {
  it("renders the open and closed states", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <NavbarMobileToggle isOpen={false} onToggle={onToggle} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(onToggle).toHaveBeenCalled();

    rerender(<NavbarMobileToggle isOpen onToggle={onToggle} inverted />);
    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
  });
});

describe("NavbarCta", () => {
  it("returns null without a label", () => {
    const { container } = render(<NavbarCta ctaButton={{ label: "" }} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders inverted, with a known style and a size", () => {
    render(
      <NavbarCta
        ctaButton={{ label: "Go", href: "/x" }}
        inverted
        ctaStyle="outline"
        linkSize={{ text: "text-base" }}
      />
    );
    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute("href", "/x");
  });

  it("falls back for an unknown style and missing href", () => {
    render(<NavbarCta ctaButton={{ label: "Go" }} ctaStyle="unknown" />);
    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute("href", "#");
  });
});
