import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// jsdom under Node 26 does not always expose a working Web Storage
// implementation, so install a minimal in-memory polyfill when missing.
function createMemoryStorage() {
  let store = new Map();
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => {
      store.set(String(key), String(value));
    },
    removeItem: (key) => {
      store.delete(key);
    },
    clear: () => {
      store = new Map();
    },
    key: (index) => Array.from(store.keys())[index] ?? null,
    get length() {
      return store.size;
    },
  };
}

function ensureStorage(name) {
  try {
    if (globalThis[name] && typeof globalThis[name].setItem === "function") {
      // Probe it — some environments expose a throwing stub.
      globalThis[name].setItem("__probe__", "1");
      globalThis[name].removeItem("__probe__");
      return;
    }
  } catch {
    // fall through to polyfill
  }
  Object.defineProperty(globalThis, name, {
    configurable: true,
    writable: true,
    value: createMemoryStorage(),
  });
}

ensureStorage("localStorage");
ensureStorage("sessionStorage");

// Unmount React trees and reset the DOM between tests so component
// tests never leak state into one another.
afterEach(() => {
  cleanup();
  globalThis.localStorage?.clear();
  globalThis.sessionStorage?.clear();
});
