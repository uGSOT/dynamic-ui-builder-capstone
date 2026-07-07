import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import builderReducer from "../store/builderSlice";
import galleryReducer from "../store/gallerySlice";
import uiReducer from "../store/uiSlice";

export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      builder: builderReducer,
      gallery: galleryReducer,
      ui: uiReducer,
    },
    preloadedState,
  });
}

export function renderWithProviders(
  ui,
  { preloadedState, store = makeStore(preloadedState), route = "/" } = {}
) {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    );
  }
  return { store, ...render(ui, { wrapper: Wrapper }) };
}
