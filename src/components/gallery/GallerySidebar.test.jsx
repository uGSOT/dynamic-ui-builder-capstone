import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import GallerySidebar from "./GallerySidebar.jsx";

describe("GallerySidebar", () => {
  it("renders catalog entries, including ones without a dedicated icon", () => {
    render(<GallerySidebar selectedType="faq" onSelectType={() => {}} />);
    expect(screen.getByText("FAQ")).toBeInTheDocument();
    expect(screen.getByText("Logo Cloud")).toBeInTheDocument();
    expect(screen.getByText("How It Works")).toBeInTheDocument();
  });

  it("invokes onSelectType when a component is clicked", () => {
    const onSelect = vi.fn();
    render(<GallerySidebar selectedType="faq" onSelectType={onSelect} />);
    fireEvent.click(screen.getByText("Hero"));
    expect(onSelect).toHaveBeenCalledWith("hero");
  });
});
