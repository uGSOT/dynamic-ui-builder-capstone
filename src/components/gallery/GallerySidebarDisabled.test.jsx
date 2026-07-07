import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

vi.mock("../../constants/galleryCatalog", () => ({
  GALLERY_CATALOG: [
    {
      id: "faq",
      label: "FAQ",
      description: "Frequently asked questions",
      available: true,
      variantCount: 1,
    },
    {
      id: "coming-soon",
      label: "Coming Soon",
      description: "Not yet available",
      available: false,
      variantCount: 0,
    },
  ],
}));

import GallerySidebar from "./GallerySidebar.jsx";

describe("GallerySidebar disabled state", () => {
  it("disables unavailable components and shows a Soon badge", () => {
    render(<GallerySidebar selectedType="faq" onSelectType={() => {}} />);
    expect(screen.getByText("Soon")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Coming Soon/ })).toBeDisabled();
  });
});
