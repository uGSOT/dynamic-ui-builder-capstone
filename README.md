# Dynamic UI Builder Studio

A frontend-only web app for designing and previewing complete **startup marketing websites** from a single JSON configuration — no backend, no drag-and-drop, no deploy step. Browse a curated component gallery, copy section JSON, assemble a full page in the builder, and preview it live at mobile, tablet, and desktop breakpoints.

> Capstone project for **upGrad School of Technology**.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [NPM Scripts](#npm-scripts)
- [How It Works](#how-it-works)
- [JSON Configuration](#json-configuration)
- [Component Catalog](#component-catalog)
- [Project Structure](#project-structure)
- [State Management](#state-management)
- [Testing](#testing)
- [Deployment](#deployment)
- [Further Documentation](#further-documentation)

---

## Overview

The product has two connected experiences that share one design system:

1. **Component Gallery** — an interactive playground to browse 12 section types (37 layout variants), tweak props/styles, toggle responsive breakpoints, and copy the resulting **section JSON**.
2. **Website Builder** — paste gallery JSON into a full site config, edit it in a Monaco editor, and watch a live, validated preview render side by side.

The workflow is intentional: **play in the gallery → copy JSON → drop it into the builder**. Customization is bounded — users adjust documented props and style tokens and choose from predefined variants, but cannot invent new component types. There is no server; drafts persist to the browser via `localStorage`.

## Key Features

- **12 section types / 37 variants** purpose-built for landing pages (navbar → footer).
- **Live JSON-driven rendering** with a responsive cascade (`mobile → tablet → desktop`).
- **Schema validation** (Zod + custom rules) surfacing field-level errors and warnings.
- **Monaco JSON editor** with formatting and debounced live preview.
- **Starter templates**: SaaS Landing, Dev Tool Launch, AI Product Waitlist.
- **Import / export** site config as `.json`; automatic draft recovery from `localStorage`.
- **Standalone preview** route (`/preview`) for a chrome-free full-page render.

## Tech Stack

| Area | Choice |
|------|--------|
| Framework | React 19 |
| Build tool | Vite 8 (Oxc transforms) |
| State | Redux Toolkit + React-Redux |
| Routing | React Router (`createBrowserRouter`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + design tokens |
| Editor | `@monaco-editor/react` |
| Validation | Zod |
| Icons | `lucide-react` |
| Testing | Vitest + Testing Library + jsdom |

## Getting Started

**Prerequisites:** Node.js 20+ (developed on Node 26) and npm.

```bash
# install dependencies
npm install

# start the dev server (default: http://localhost:5173)
npm run dev
```

## NPM Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |
| `npm test` | Run Vitest in watch mode |
| `npm run test:run` | Run the full test suite once (CI mode) |
| `npm run test:coverage` | Run tests with a coverage report |

## How It Works

```
Gallery playground  ──copy section JSON──►  Builder site config  ──►  Live preview
     (per section)                              (pages[].sections[])      (/preview)
```

Rendering pipeline:

1. `parseAndValidateJson()` parses the raw editor text and validates it against the schema.
2. `SiteRenderer` iterates `pages[0].sections` (and groups a transparent navbar over its hero).
3. `SectionRenderer` runs `resolveSection()` to merge responsive overrides, looks the variant up in `COMPONENT_REGISTRY`, and renders the matching React component.
4. Unknown `type`/`variant` values render a graceful fallback instead of crashing.

## JSON Configuration

### Site config root

```json
{
  "meta": { "title": "Acme — Ship faster", "description": "The platform for modern teams" },
  "theme": {
    "colors": { "primary": "#e50913", "background": "#ffffff", "text": "#0f0f14" },
    "typography": { "fontFamily": "plus-jakarta-sans", "scale": 1 }
  },
  "pages": [
    { "id": "home", "path": "/", "sections": [] }
  ]
}
```

### Section entry

```json
{
  "id": "hero-1",
  "type": "hero",
  "variant": "split-image-right",
  "props": {
    "headline": "Build your startup site in minutes",
    "primaryAction": { "label": "Get started", "href": "#" }
  },
  "styles": { "paddingY": 8, "background": "surface" },
  "responsive": {
    "mobile": { "styles": { "paddingY": 4 } }
  }
}
```

### Validation rules

- `type` and `variant` are required and must exist in the registry.
- Style keys not documented for a variant produce **warnings** (not errors).
- Section `id`s must be unique within a page; page `path`s must be unique.
- Pages with more than 20 sections raise a performance warning.
- Responsive overrides only apply for `mobile`, `tablet`, and `desktop`.

## Component Catalog

12 types, 37 variants. Reference images live under `public/assets/references/<type>/<variant>.png`.

| Type | Variants |
|------|----------|
| `navbar` | classic-sticky, transparent-hero, centered-logo |
| `hero` | centered, split-image-left, split-image-right, with-social-proof |
| `logo-cloud` | simple-row, with-heading, logo-grid |
| `features` | icon-grid, alternating-rows, bento-grid |
| `how-it-works` | steps-horizontal, steps-vertical, icon-cards |
| `stats` | inline-row, stat-cards, split-with-copy |
| `pricing` | three-tier, two-tier-highlight, single-plan-focus |
| `testimonials` | card-grid, featured-single, carousel |
| `cta` | full-width-centered, split-with-image, newsletter-signup |
| `team` | grid-simple, grid-with-bio, compact-row |
| `footer` | multi-column, minimal-centered, with-newsletter |
| `faq` | accordion-single, accordion-two-column, grouped-category |

The registry (`src/catalog/registry.js`) is the single source of truth: each variant exports a React `component`, `defaultProps`, `defaultStyles`, and a `propSchema` used by the gallery reference table and the validator.

## Project Structure

```
src/
├── main.jsx                # App bootstrap (Redux Provider + StrictMode)
├── App.jsx                 # Routes: /, /gallery, /builder, /preview
├── pages/                  # HomePage, GalleryPage, BuilderPage, PreviewPage
├── components/
│   ├── layouts/            # AppLayout, AppHeader
│   ├── builder/            # JsonEditor, PreviewFrame, ValidationPanel, ...
│   ├── gallery/            # GallerySidebar, VariantList, JsonEditorPanel, ...
│   └── ui/                 # Button, Icon, HowItWorks
├── renderer/               # SiteRenderer, SectionRenderer
├── catalog/                # 12 section types → 37 variants + registry, styleTokens
├── store/                  # Redux slices: builder, ui, gallery
├── templates/              # Blank + 3 starter site configs
├── utils/                  # validateConfig (Zod), resolveSection, storage, previewViewport, ...
├── constants/              # gallery catalog metadata
└── test/                   # Vitest setup (jest-dom, storage polyfill, cleanup)
```

## State Management

Three Redux Toolkit slices (`src/store/index.js`):

- **`builder`** — the raw JSON text, parsed `siteConfig`, parse/validation errors, and `isValid`. Actions: `setRawJson`, `loadTemplate`, `resetBuilder`, `clearDraft`. Draft persists to `localStorage` (`uibuilder:draft`).
- **`ui`** — the active preview `viewport`. Action: `setViewport`. Persists to `uibuilder:preferences`.
- **`gallery`** — playground state scaffolding (currently pages manage their own local state).

## Testing

Tests run on **[Vitest](https://vitest.dev)** with **[Testing Library](https://testing-library.com)** and a **jsdom** environment.

```bash
npm run test:run      # run everything once
npm test              # watch mode
npm run test:coverage # with coverage
```

### Configuration

- `vite.config.js` holds the `test` block (`globals: true`, `environment: 'jsdom'`, setup file, `src/**/*.{test,spec}.{js,jsx}`).
- Because Vite 8 uses Oxc (which does not parse JSX in `.js` files by default), a small `jsxInJs` pre-transform plugin in `vite.config.js` enables JSX inside `.js` files — many component and test files rely on this.
- `src/test/setup.js` wires up `@testing-library/jest-dom`, auto-cleans the DOM after each test, and installs an in-memory Web Storage polyfill (Node 26 + jsdom does not always expose one).

### What is covered

- **Core logic (new, all passing):** JSON schema validation, the responsive `resolveSection` cascade, viewport helpers, `localStorage` helpers, the `builder` and `ui` reducers, the component registry, and every starter template validating cleanly.
- **Layout components:** `AppHeader` and `AppLayout` render/navigation tests.
- **Catalog components:** a broad set of Testing Library render/interaction tests per variant.

The full suite is green (**304 tests across 47 files**). Run `npm run test:run` to see the current breakdown.

## Deployment

The app is a static SPA. `vercel.json` rewrites all routes to `/index.html` so client-side routes (`/gallery`, `/builder`, `/preview`) resolve on refresh/deep-link.

```bash
npm run build   # outputs to dist/
```

Deploy the `dist/` directory to any static host (Vercel, Netlify, GitHub Pages, S3, etc.).

## Further Documentation

Detailed product and design docs live in `docs/`:

- [`docs/PRD.md`](docs/PRD.md) — product requirements
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — architecture overview
- [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — full component/variant specs
- [`docs/STORIES.md`](docs/STORIES.md) — user stories
