import { render } from "@testing-library/react";
import Icon from "./Icon.jsx";

describe("Icon", () => {
  it.each(["github", "linkedin", "twitter", "facebook", "youtube", "instagram"])(
    "renders the %s brand icon (case-insensitive)",
    (name) => {
      const { container } = render(<Icon name={name.toUpperCase()} size={24} />);
      expect(container.querySelector("svg")).toBeInTheDocument();
    }
  );

  it("renders a lucide icon by name", () => {
    const { container } = render(<Icon name="Users" className="c" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("returns null for an unknown icon name", () => {
    const { container } = render(<Icon name="DefinitelyNotAnIcon" />);
    expect(container.firstChild).toBeNull();
  });

  it("returns null when no name is given", () => {
    const { container } = render(<Icon />);
    expect(container.firstChild).toBeNull();
  });
});
