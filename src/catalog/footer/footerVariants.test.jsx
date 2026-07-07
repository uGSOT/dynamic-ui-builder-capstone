import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { vi, afterEach, beforeAll } from "vitest";
import MinimalCentered from "./MinimalCentered/MinimalCentered.jsx";
import MultiColumn from "./MultiColumn/MultiColumn.jsx";
import WithNewsletter from "./WithNewsletter/WithNewsletter.jsx";

beforeAll(() => {
  window.scrollTo = vi.fn();
});
afterEach(cleanup);

const imageLogo = { type: "image", src: "/logo.png", alt: "Brand" };
const imageLogoNoAlt = { type: "image", src: "/logo.png" };
const emptyTextLogo = { type: "text" };

const socialLinks = [{ platform: "X", href: "#", icon: "Twitter" }];
const links = [{ label: "Home", href: "#" }];
const columns = [{ title: "Product", links: [{ label: "Docs", href: "#" }] }];

const backToTopLabeled = { enabled: true, label: "Top" };
const backToTopNoLabel = { enabled: true };

describe("footer variants", () => {
  it("MinimalCentered covers image logo, fallbacks and back-to-top", () => {
    render(
      <MinimalCentered
        logo={imageLogo}
        links={links}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopLabeled}
        styles={{}}
      />
    );
    fireEvent.click(screen.getByLabelText("Back to top"));
    expect(window.scrollTo).toHaveBeenCalled();
    cleanup();

    render(
      <MinimalCentered
        logo={emptyTextLogo}
        links={links}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopNoLabel}
        styles={{}}
      />
    );
    expect(screen.getByText("Back to Top")).toBeInTheDocument();
    expect(screen.getByText("Acme")).toBeInTheDocument();
  });

  it("MultiColumn covers image logo (no alt), text fallback and back-to-top", () => {
    render(
      <MultiColumn
        logo={imageLogoNoAlt}
        columns={columns}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopLabeled}
        styles={{}}
      />
    );
    fireEvent.click(screen.getByLabelText("Back to top"));
    cleanup();

    render(
      <MultiColumn
        logo={emptyTextLogo}
        columns={columns}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopNoLabel}
        styles={{}}
      />
    );
    expect(screen.getByText("Back to Top")).toBeInTheDocument();
  });

  it("WithNewsletter handles submit, fallbacks and back-to-top", () => {
    vi.useFakeTimers();
    render(
      <WithNewsletter
        logo={imageLogoNoAlt}
        columns={columns}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopLabeled}
        newsletter={{ title: "News", description: "desc" }}
        styles={{}}
      />
    );
    const form = document.querySelector("form");
    fireEvent.submit(form);
    expect(screen.queryByText("Subscribed")).not.toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText(/Enter your email/), {
      target: { value: "me@example.com" },
    });
    fireEvent.submit(form);
    expect(screen.getByText("Subscribed")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.queryByText("Subscribed")).not.toBeInTheDocument();
    vi.useRealTimers();

    fireEvent.click(screen.getByLabelText("Back to top"));
    cleanup();

    render(
      <WithNewsletter
        logo={emptyTextLogo}
        columns={columns}
        socialLinks={socialLinks}
        copyright="© 2026"
        backToTop={backToTopNoLabel}
        newsletter={null}
        styles={{}}
      />
    );
    expect(screen.getByText("Back to Top")).toBeInTheDocument();
  });
});
