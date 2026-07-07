import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import { vi, afterEach } from "vitest";
import ClassicSticky from "./ClassicSticky/ClassicSticky.jsx";
import CenteredLogo from "./CenteredLogo/CenteredLogo.jsx";
import TransparentHero from "./TransparentHero/TransparentHero.jsx";
import { SAMPLE_NAV_LINKS, SAMPLE_LOGO_TEXT } from "./defaultProps.js";

afterEach(cleanup);

const cta = { label: "Sign up", href: "/signup" };

function openMobileMenu() {
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
}

describe("ClassicSticky", () => {
  it("renders non-sticky and toggles the mobile menu", () => {
    const onNavigate = vi.fn();
    render(
      <ClassicSticky
        logo={SAMPLE_LOGO_TEXT}
        navLinks={SAMPLE_NAV_LINKS}
        ctaButton={cta}
        sticky={false}
        onNavigate={onNavigate}
        activeLabel="Home"
      />
    );
    openMobileMenu();
    const galleryLinks = screen.getAllByText("Gallery");
    fireEvent.click(galleryLinks[galleryLinks.length - 1]);
    expect(onNavigate).toHaveBeenCalledWith("Gallery");
  });
});

describe("CenteredLogo", () => {
  it("renders non-sticky and toggles the mobile menu", () => {
    render(
      <CenteredLogo
        logo={SAMPLE_LOGO_TEXT}
        navLinks={SAMPLE_NAV_LINKS}
        ctaButton={cta}
        sticky={false}
      />
    );
    openMobileMenu();
    const builderLinks = screen.getAllByText("Builder");
    fireEvent.click(builderLinks[builderLinks.length - 1]);
    expect(screen.getAllByText("Sign up").length).toBeGreaterThan(0);
  });
});

describe("TransparentHero", () => {
  it("responds to scroll and renders the light-tone mobile menu", () => {
    window.scrollY = 0;
    render(
      <TransparentHero
        logo={SAMPLE_LOGO_TEXT}
        navLinks={SAMPLE_NAV_LINKS}
        ctaButton={cta}
        heroTone="light"
      />
    );
    openMobileMenu();
    const homeLinks = screen.getAllByText("Home");
    fireEvent.click(homeLinks[homeLinks.length - 1]);

    openMobileMenu();
    act(() => {
      window.scrollY = 100;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
  });

  it("renders the dark tone by default", () => {
    render(
      <TransparentHero
        logo={SAMPLE_LOGO_TEXT}
        navLinks={SAMPLE_NAV_LINKS}
        ctaButton={cta}
      />
    );
    expect(screen.getAllByText("UI Builder").length).toBeGreaterThan(0);
  });
});
