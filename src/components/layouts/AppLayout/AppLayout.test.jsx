import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./AppLayout.jsx";

function renderLayout() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<div>Outlet content</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("AppLayout", () => {
  it("renders the shared header", () => {
    renderLayout();
    expect(screen.getByText("UI Builder")).toBeInTheDocument();
  });

  it("renders routed child content through the outlet", () => {
    renderLayout();
    expect(screen.getByText("Outlet content")).toBeInTheDocument();
  });

  it("wraps outlet content in a main landmark", () => {
    renderLayout();
    expect(screen.getByRole("main")).toContainElement(
      screen.getByText("Outlet content")
    );
  });
});
