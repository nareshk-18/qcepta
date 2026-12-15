<div align="center">

# qcepta

**Interactive 3D visualizations and step-by-step proofs for mathematics.**

[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-6366f1?style=for-the-badge&logo=github)](https://nareshk-18.github.io/qcepta/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-34d399?style=for-the-badge)](https://nareshk-18.github.io/qcepta/)
[![Mobile Ready](https://img.shields.io/badge/Mobile-Touch%20%26%20Pinch-38bdf8?style=for-the-badge)](https://nareshk-18.github.io/qcepta/maths/direction-cosines/)

[Explore Live Hub](https://nareshk-18.github.io/qcepta/) · [Open Direction Cosines 3D Lab](https://nareshk-18.github.io/qcepta/maths/direction-cosines/)

</div>

---

## Overview

**qcepta** turns abstract 3D geometry and algebraic derivations into hands-on, browser-based visual labs. Every module pairs a real-time 3D canvas with toggleable construction layers and guided step-by-step proofs—engineered with pure HTML, CSS, and vanilla JavaScript so it works smoothly on both desktop and mobile without any build tools or external dependencies.

## Live Modules

| Module | Topic | Highlights | Live Link |
| :--- | :--- | :--- | :--- |
| **Direction Cosines & Ratios** | 3D Geometry | 8 interactive 3D problems, live sandbox, layer toggles | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/direction-cosines/) |
| **3D Vectors** | Vectors | 6 problems: dot/cross product, area, parallelepiped volume | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/vectors-3d/) |
| **Lines & Planes in 3D** | 3D Geometry | 5 problems: plane angles, intersections, skew-line distance | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/lines-and-planes/) |
| **Conic Sections** | Conics | 5 problems + live 3D cone-slicing plane tilt slider | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/conic-sections/) |
| **Matrices** | Algebra | 19 problems: determinant proofs, Cramer's rule, inversion, Gauss–Jordan | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/matrices/) |
| **Product of Vectors** | Vectors | 13 problems: skew-line distance, planes, vector & scalar triple products | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/product-of-vectors/) |
| **Trigonometry up to Transformations** | Trigonometry | 34 problems: conditional identities, sum-to-product, special angles | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/trigonometry-transformations/) |
| **Differentiation** | Calculus | 13 problems: implicit, inverse trig, parametric, logarithmic | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/differentiation/) |
| **Straight Lines** | 2D Geometry | 25 parts: circumcentre, orthocentre, reflection/foot, concurrency, angles | [Launch Lab →](https://nareshk-18.github.io/qcepta/maths/straight-lines/) |

<details>
<summary><strong>View all 8 problems in Direction Cosines & Ratios</strong></summary>

1. **Ray & 4 Cube Diagonals** — $\cos^2\alpha + \cos^2\beta + \cos^2\gamma + \cos^2\delta = \frac{4}{3}$
2. **Simultaneous Equations I** — $l + m + n = 0$ & $l^2 + m^2 - n^2 = 0$
3. **Simultaneous Equations II** — $3l + m + 5n = 0$ & $6mn - 2nl + 5lm = 0$
4. **Angle Between 2 Cube Diagonals**
5. **Simultaneous Equations III** — $l + m + n = 0$ & $mn - 2nl - 2lm = 0$
6. **Simultaneous Equations IV** — $l - 5m + 3n = 0$ & $7l^2 + 5m^2 - 3n^2 = 0$
7. **Angles of Triangle $A, B, C$**
8. **Classify Triangle by Sides**

</details>

## Features

- **Real-Time 3D Canvas:** Drag to orbit, pinch-to-zoom on touchscreens, Ctrl+scroll (or click into the scene, then scroll) on desktop, arrow keys when the canvas is focused, and one-tap camera reset.
- **Layer Controls:** Toggle geometric elements (cubes, diagonals, rays, planes, triangles) independently to build spatial intuition.
- **Guided Proofs:** Reveal solutions step by step or expand all steps with intuition notes.
- **Mobile-First UX:** Horizontal scrollable problem switcher, touch-friendly controls, and scrollable math blocks.
- **Dark & Light Themes:** Persistent theme switcher synced across pages.
- **Works Offline:** Zero frameworks, bundlers, or CDN calls; a service worker caches every module after the first visit.

## Project Structure

```text
qcepta/
├── .nojekyll                   # Bypass Jekyll for direct static hosting
├── index.html                  # Data-driven landing page & module hub
├── modules.js                  # Central catalog of interactive modules
├── sw.js                       # Service worker: offline cache (bump CACHE_VERSION when its file list changes)
├── package.json                # Test & local-server scripts (no runtime dependencies)
├── core/
│   ├── styles.css              # Shared design tokens, themes & mobile layout
│   ├── math.js                 # tex() helper + KaTeX auto-render wrapper
│   ├── offline.js              # Registers the service worker
│   ├── quiz.js                 # Practice-mode answer checking
│   ├── storage.js              # Safe localStorage helpers (progress, bookmarks, theme)
│   ├── scene3d.js              # Reusable 3D canvas engine (orbit, pinch, zoom, conics)
│   ├── shell.js                # Builds the shared lesson page (sidebar, cards, nav) from module data
│   ├── viewer.js               # Shared step-by-step lesson controller
│   └── vendor/katex/           # Self-hosted KaTeX (JS, CSS, fonts)
├── maths/
│   ├── direction-cosines/      # Each module: thin index.html + data.js
│   ├── vectors-3d/
│   ├── lines-and-planes/
│   └── conic-sections/
├── tests/                      # node:test unit tests + module data validation
└── docs/plans/                 # Milestone implementation plans
```

## Adding a Module

The lesson page itself (sidebar, question card, 3D canvas, solution card, footer nav) is built by `core/shell.js` from the module's data, so a new module needs only four things:

1. **`maths/<id>/data.js`** exporting `MODULE_DATA` with `id`, `title`, `subtitle` and `questions`. The sidebar title, subtitle and "0 / N" progress count come from these.
2. **`maths/<id>/index.html`**: copy an existing module's page and change only its `<title>`. It holds the `<head>` (early-theme script, stylesheets, KaTeX), an empty `<div id="app" class="app-shell">` with a `<noscript>` note, and a script that calls `initViewer(MODULE_DATA)`.
3. **An entry in `modules.js`** so the module appears on the hub.
4. **The id in `MODULE_DIRS` in `sw.js`** so it works offline, plus a bump of `CACHE_VERSION`.

`npm test` checks that the page, the `modules.js` entry and the `sw.js` entry all exist and agree.

## Run Locally

```bash
git clone https://github.com/nareshk-18/qcepta.git
cd qcepta
npm start            # serves the site at http://localhost:8080
```

The pages use ES modules, which browsers refuse to load from `file://`, so open the site through a local web server rather than by double-clicking `index.html`. Any static server works, for example `python -m http.server 8080`.

## Run Tests

Requires Node.js 21 or newer:

```bash
npm test
```

Tests also run on every push and pull request via GitHub Actions. `tests/modules-data.test.mjs` checks every module's content and runs each "Try Your Own Values" slider across all its values, so authoring mistakes in a `data.js` are caught before they ship.

Note: the service worker serves cached files first and refreshes them in the background, so while developing locally a change may need a second reload to appear (or tick *Update on reload* in DevTools → Application).
