import { render, fireEvent } from "@testing-library/react";

import PreviewFrame from "./PreviewFrame.jsx";

describe("PreviewFrame", () => {
  it("renders an iframe and portals children into its body on load", () => {
    // Provide a stylesheet + style node so syncIframeStyles clones them.
    const style = document.createElement("style");
    style.textContent = ".x{color:red}";
    document.head.appendChild(style);

    const { container, unmount } = render(
      <PreviewFrame width={390} height={844}>
        <div data-testid="child">Preview content</div>
      </PreviewFrame>
    );
    const iframe = container.querySelector("iframe");
    expect(iframe).toBeInTheDocument();

    // Fire the load event so the effect wires up the portal mount node.
    fireEvent.load(iframe);

    const doc = iframe.contentDocument;
    expect(doc.body.className).toContain("bg-surface");
    expect(doc.head.querySelector("style")).toBeTruthy();

    // Unmount to exercise the cleanup path.
    unmount();
    document.head.removeChild(style);
  });

  it("ignores the load event when the iframe has no document", () => {
    const { container } = render(
      <PreviewFrame width={390} height={844}>
        <div>child</div>
      </PreviewFrame>
    );
    const iframe = container.querySelector("iframe");
    Object.defineProperty(iframe, "contentDocument", {
      configurable: true,
      get: () => null,
    });
    fireEvent.load(iframe);
    expect(iframe).toBeInTheDocument();
  });
});
