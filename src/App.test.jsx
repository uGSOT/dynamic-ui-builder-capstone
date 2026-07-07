import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { vi } from "vitest";
import store from "./store/index.js";

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    createBrowserRouter: (routes) => routes,
    RouterProvider: ({ router }) => (
      <div data-testid="router">{router.length} routes</div>
    ),
  };
});

import App from "./App.jsx";

describe("App", () => {
  it("wires up the router with all routes", () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    expect(screen.getByTestId("router")).toHaveTextContent("2 routes");
  });
});
