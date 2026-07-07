import { render } from "@testing-library/react";
import { DynamicIcon } from "./iconmap.js";

describe("DynamicIcon", () => {
  it("renders the requested lucide icon when the name is valid", () => {
    const { container } = render(<DynamicIcon name="Users" className="x" />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("x");
  });

  it("falls back to HelpCircle when the icon name is unknown", () => {
    const { container } = render(
      <DynamicIcon name="NotARealIconName" className="y" size={30} />
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveClass("y");
    expect(svg).toHaveAttribute("width", "30");
  });

  it("uses the default size when none is provided", () => {
    const { container } = render(<DynamicIcon name="Star" />);
    expect(container.querySelector("svg")).toHaveAttribute("width", "20");
  });
});
