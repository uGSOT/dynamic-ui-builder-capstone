import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import FaqSectionHeader from "./faq/FaqSectionHeader.jsx";
import HeroSectionHeader from "./hero/HeroSectionHeader.jsx";
import StatsSectionHeader from "./stats/StatsSectionHeader.jsx";
import FeatureSectionHeader from "./features/FeatureSectionHeader.jsx";
import FaqAccordionItem from "./faq/FaqAccordionItem.jsx";
import FeatureIconCard from "./features/FeatureIconCard.jsx";
import FeatureImageSlot from "./features/FeatureImageSlot.jsx";

const accent = {
  tagBg: "bg-red-100",
  tagText: "text-red-700",
  border: "border-red-200",
  iconText: "text-red-600",
};

describe("FaqSectionHeader", () => {
  it("returns null with no content", () => {
    const { container } = render(<FaqSectionHeader />);
    expect(container.firstChild).toBeNull();
  });

  it("renders each alignment", () => {
    ["center", "right", "left"].forEach((align) => {
      const { unmount } = render(
        <FaqSectionHeader heading="H" subheading="S" align={align} />
      );
      expect(screen.getByText("H")).toBeInTheDocument();
      unmount();
    });
  });
});

describe("HeroSectionHeader", () => {
  it("returns null with no content", () => {
    const { container } = render(<HeroSectionHeader />);
    expect(container.firstChild).toBeNull();
  });

  it("renders heading only and subheading only", () => {
    const { unmount } = render(<HeroSectionHeader heading="Only H" />);
    expect(screen.getByText("Only H")).toBeInTheDocument();
    unmount();
    render(<HeroSectionHeader subheading="Only S" />);
    expect(screen.getByText("Only S")).toBeInTheDocument();
  });
});

describe("StatsSectionHeader", () => {
  it("returns null with no content", () => {
    const { container } = render(<StatsSectionHeader />);
    expect(container.firstChild).toBeNull();
  });

  it("renders heading only and subheading only", () => {
    const { unmount } = render(<StatsSectionHeader heading="H only" />);
    expect(screen.getByText("H only")).toBeInTheDocument();
    unmount();
    render(<StatsSectionHeader subheading="S only" />);
    expect(screen.getByText("S only")).toBeInTheDocument();
  });
});

describe("FeatureSectionHeader", () => {
  it("renders centered with and without a subheading", () => {
    const { unmount } = render(
      <FeatureSectionHeader heading="H" subheading="S" align="center" />
    );
    expect(screen.getByText("S")).toBeInTheDocument();
    unmount();
    render(<FeatureSectionHeader heading="H2" align="left" />);
    expect(screen.getByText("H2")).toBeInTheDocument();
  });
});

describe("FaqAccordionItem", () => {
  it("toggles open and closed", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <FaqAccordionItem question="Q" answer="A" isOpen={false} onToggle={onToggle} />
    );
    expect(screen.queryByText("A")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(onToggle).toHaveBeenCalled();
    rerender(
      <FaqAccordionItem question="Q" answer="A" isOpen onToggle={onToggle} />
    );
    expect(screen.getByText("A")).toBeInTheDocument();
  });
});

describe("FeatureIconCard", () => {
  it("renders highlighted with a tag and a known icon", () => {
    render(
      <FeatureIconCard
        icon="Zap"
        title="T"
        description="D"
        accent={accent}
        highlight
        tag="New"
      />
    );
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.getByText("T")).toBeInTheDocument();
  });

  it("renders non-highlighted with a fallback icon and no tag", () => {
    render(
      <FeatureIconCard
        icon="NotARealIcon"
        title="T2"
        description="D2"
        accent={accent}
      />
    );
    expect(screen.getByText("T2")).toBeInTheDocument();
  });
});

describe("FeatureImageSlot", () => {
  it("renders an image when a src is provided", () => {
    const { container } = render(
      <FeatureImageSlot src="/x.png" alt="pic" accent={accent} />
    );
    expect(container.querySelector("img")).toHaveAttribute("src", "/x.png");
  });

  it("renders an icon placeholder when there is no src", () => {
    const { container } = render(
      <FeatureImageSlot icon="Rocket" accent={accent} />
    );
    expect(container.querySelector("svg")).toBeInTheDocument();
  });
});
