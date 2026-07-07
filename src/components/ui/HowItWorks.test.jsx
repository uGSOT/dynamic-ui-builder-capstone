import { render, screen } from "@testing-library/react";
import HowItWorks from "./HowItWorks.jsx";

const items = [
  { step: "01", title: "Sign up", description: "Create an account", icon: "Rocket" },
  { title: "Build", description: "Assemble your page" },
  { step: "03", title: "Ship", description: "Publish it" },
];

describe("HowItWorks", () => {
  it("returns null without sectionConfig or props", () => {
    const { container } = render(<HowItWorks />);
    expect(container.firstChild).toBeNull();
    const { container: c2 } = render(<HowItWorks sectionConfig={{ variant: "x" }} />);
    expect(c2.firstChild).toBeNull();
  });

  it("renders the steps-horizontal variant with header", () => {
    render(
      <HowItWorks
        sectionConfig={{
          variant: "steps-horizontal",
          props: { heading: "How it works", subheading: "Three steps", items },
        }}
      />
    );
    expect(screen.getByText("How it works")).toBeInTheDocument();
    expect(screen.getByText("Three steps")).toBeInTheDocument();
    expect(screen.getByText("Sign up")).toBeInTheDocument();
  });

  it("renders the steps-vertical variant", () => {
    render(
      <HowItWorks
        sectionConfig={{
          variant: "steps-vertical",
          props: { items, background: "navy" },
        }}
      />
    );
    expect(screen.getByText("Build")).toBeInTheDocument();
  });

  it("renders the icon-cards variant (navy background)", () => {
    render(
      <HowItWorks
        sectionConfig={{
          variant: "icon-cards",
          props: { items, background: "navy", paddingY: 8 },
        }}
      />
    );
    expect(screen.getByText("Ship")).toBeInTheDocument();
  });

  it("falls back to default background and padding tokens", () => {
    const { container } = render(
      <HowItWorks
        sectionConfig={{
          variant: "icon-cards",
          props: { items, background: "unknown", paddingY: 999 },
        }}
      />
    );
    expect(container.querySelector("section").className).toContain("bg-surface");
  });
});
