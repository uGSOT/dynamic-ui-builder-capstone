import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import VariantList from "./VariantList.jsx";

const variants = {
  a: { id: "a", name: "Alpha", description: "First" },
  b: { id: "b", name: "Beta", description: "Second" },
};

describe("VariantList", () => {
  it("renders variants and marks the selected one", () => {
    render(
      <VariantList
        variants={variants}
        selectedVariant="a"
        onSelectVariant={() => {}}
      />
    );
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("calls onSelectVariant when a variant is clicked", () => {
    const onSelect = vi.fn();
    render(
      <VariantList
        variants={variants}
        selectedVariant="a"
        onSelectVariant={onSelect}
      />
    );
    fireEvent.click(screen.getByText("Beta"));
    expect(onSelect).toHaveBeenCalledWith("b");
  });
});
