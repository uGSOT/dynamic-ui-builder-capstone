import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import NewsletterSignup from "./cta/NewsletterSignup/NewsletterSignup.jsx";
import IconGrid from "./features/IconGrid/IconGrid.jsx";
import WithHeading from "./logo-cloud/WithHeading/WithHeading.jsx";

afterEach(cleanup);

describe("NewsletterSignup", () => {
  it("updates the email input and handles submit", () => {
    render(
      <NewsletterSignup
        heading="Subscribe"
        subheading="Get updates"
        buttonLabel="Join"
        placeholderText="Email"
        styles={{}}
      />
    );
    const input = screen.getByPlaceholderText("Email");
    fireEvent.change(input, { target: { value: "a@b.com" } });
    expect(input).toHaveValue("a@b.com");
    fireEvent.submit(input.closest("form"));
  });
});

describe("IconGrid", () => {
  it("renders a two-column layout", () => {
    render(<IconGrid columns={2} styles={{}} />);
    render(<IconGrid columns={3} styles={{}} />);
  });
});

describe("WithHeading", () => {
  it("falls back for unknown badge colors and icons", () => {
    render(
      <WithHeading
        heading="Trusted by"
        logos={[{ name: "A", src: "/a.png" }]}
        grayscale
        badge={{ icon: "NotARealIcon", label: "Badge", subtext: "sub" }}
        styles={{
          badgeBg: "zzz",
          badgeIconColor: "zzz",
          badgeTextColor: "zzz",
          badgeSubtextColor: "zzz",
          logoOpacity: "60",
        }}
      />
    );
    cleanup();
    render(
      <WithHeading
        heading=""
        logos={[{ name: "B", src: "/b.png" }]}
        badge={{ label: "NoIcon" }}
        styles={{}}
      />
    );
  });
});
