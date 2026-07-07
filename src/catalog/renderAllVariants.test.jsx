import { render, cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import { COMPONENT_REGISTRY } from "./registry.js";

afterEach(cleanup);

const STYLE_VARIATIONS = [
  {},
  { background: "navy", accentColor: "brand", headingAlign: "center" },
  { background: "muted", accentColor: "none", headingAlign: "right" },
  { background: "surface", cardBorder: "none", cardBackground: "none" },
  { background: "transparent", headingAlign: "left", cardSize: "lg" },
];

describe("catalog variants render across prop/style combinations", () => {
  Object.entries(COMPONENT_REGISTRY).forEach(([type, comp]) => {
    Object.entries(comp.variants).forEach(([variantId, variant]) => {
      const Comp = variant.component;

      it(`${type}/${variantId} renders with default props and each style variation`, () => {
        STYLE_VARIATIONS.forEach((styles) => {
          render(
            <Comp
              {...(variant.defaultProps ?? {})}
              styles={{ ...(variant.defaultStyles ?? {}), ...styles }}
            />
          );
          cleanup();
        });
      });

      it(`${type}/${variantId} renders with empty props`, () => {
        render(<Comp styles={{}} />);
      });
    });
  });
});
