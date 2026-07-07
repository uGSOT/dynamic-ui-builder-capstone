import { render, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import InlineRow from "./InlineRow/InlineRow.jsx";
import StatCards from "./StatCards/StatCards.jsx";
import SplitWithCopy from "./SplitWithCopy/SplitWithCopy.jsx";

afterEach(cleanup);

const MIXED_STATS = [
  { value: "100", label: "Users", suffix: "+", icon: "Users" },
  { value: "50", label: "No icon or suffix" },
];

describe("stats variants", () => {
  [InlineRow, StatCards, SplitWithCopy].forEach((Comp) => {
    it(`${Comp.name} renders stats with and without icon/suffix and a heading`, () => {
      render(<Comp heading="Metrics" body="Some copy" stats={MIXED_STATS} styles={{}} />);
      cleanup();
      render(<Comp heading="" body="" stats={MIXED_STATS} styles={{}} />);
    });
  });
});
