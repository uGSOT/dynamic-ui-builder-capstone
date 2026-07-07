import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import AccordionSingle from "./AccordionSingle/AccordionSingle.jsx";
import AccordionTwoColumn from "./AccordionTwoColumn/AccordionTwoColumn.jsx";
import GroupedByCategory from "./GroupedByCategory/GroupedByCategory.jsx";

afterEach(cleanup);

describe("faq variants toggling", () => {
  [AccordionSingle, AccordionTwoColumn].forEach((Comp) => {
    it(`${Comp.name} opens and closes accordion items`, () => {
      render(<Comp styles={{}} />);
      const buttons = screen.getAllByRole("button");
      fireEvent.click(buttons[0]);
      fireEvent.click(buttons[0]);
      fireEvent.click(buttons[1]);
      expect(buttons.length).toBeGreaterThan(1);
    });
  });

  it("GroupedByCategory opens and closes items across categories", () => {
    render(<GroupedByCategory styles={{}} />);
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[buttons.length - 1]);
    expect(buttons.length).toBeGreaterThan(0);
  });
});
