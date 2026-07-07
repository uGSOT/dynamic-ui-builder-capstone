import { render, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import GridLayout from "./GridLayout/GridLayout.jsx";
import GridWithDescription from "./GridWithDescription/GridWithDescription.jsx";
import ShowcaseRow from "./ShowcaseRow/ShowcaseRow.jsx";

afterEach(cleanup);

const MEMBERS = [
  {
    name: "Ada",
    role: "CEO",
    avatar: "/ada.png",
    bio: "Founder",
    links: [
      { type: "twitter", url: "#" },
      { type: "linkedin", url: "#" },
      { type: "github", url: "#" },
    ],
  },
  { name: "Bo", role: "CTO", avatar: "/bo.png" },
];

describe("team variants", () => {
  [GridLayout, GridWithDescription, ShowcaseRow].forEach((Comp) => {
    it(`${Comp.name} renders header variations and members`, () => {
      render(
        <Comp heading="Team" subheading="Meet us" members={MEMBERS} styles={{}} />
      );
      cleanup();
      render(<Comp heading="Team" subheading="" members={MEMBERS} styles={{}} />);
      cleanup();
      render(<Comp heading="" subheading="Meet us" members={MEMBERS} styles={{}} />);
      cleanup();
      render(<Comp heading="" subheading="" members={MEMBERS} styles={{}} />);
    });
  });
});
