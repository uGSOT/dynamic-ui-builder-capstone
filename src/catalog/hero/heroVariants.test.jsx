import { render, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import Centered from "./Centered/Centered.jsx";
import SplitImageLeft from "./SplitImageLeft/SplitImageLeft.jsx";
import SplitImageRight from "./SplitImageRight/SplitImageRight.jsx";
import WithSocialProof from "./WithSocialProof/WithSocialProof.jsx";

afterEach(cleanup);

const HEROES = [Centered, SplitImageLeft, SplitImageRight, WithSocialProof];

const OFF = {
  heading: "H",
  subheading: "S",
  primaryAction: {},
  secondaryAction: {},
  badge: null,
  imageUrl: null,
  socialProofText: null,
  socialProofAvatars: [],
  styles: {},
};

const ON = {
  heading: "H",
  subheading: "S",
  primaryAction: { label: "Primary" },
  secondaryAction: { label: "Secondary" },
  badge: "Badge",
  imageUrl: "/hero.png",
  socialProofText: "Loved by many",
  socialProofAvatars: ["/a.png", "/b.png"],
  styles: {},
};

describe("hero variants optional-prop branches", () => {
  HEROES.forEach((Hero) => {
    it(`${Hero.name} renders with all optional content off`, () => {
      render(<Hero {...OFF} />);
    });
    it(`${Hero.name} renders with all optional content on (href fallback)`, () => {
      render(<Hero {...ON} />);
    });
  });
});
