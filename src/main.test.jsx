import { vi } from "vitest";

const renderSpy = vi.fn();

vi.mock("react-dom/client", () => ({
  createRoot: vi.fn(() => ({ render: renderSpy })),
}));

vi.mock("./App.jsx", () => ({ default: () => null }));
vi.mock("./index.css", () => ({}));

describe("main entry", () => {
  it("mounts the app into the #root element", async () => {
    const root = document.createElement("div");
    root.id = "root";
    document.body.appendChild(root);

    const { createRoot } = await import("react-dom/client");
    await import("./main.jsx");

    expect(createRoot).toHaveBeenCalledWith(root);
    expect(renderSpy).toHaveBeenCalledTimes(1);
  });
});
