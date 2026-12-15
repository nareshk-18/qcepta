# Milestone 5: Self-Hosted KaTeX Math Rendering

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bundle self-hosted KaTeX for crisp matrices, determinants, integrals, and vectors while remaining 100% offline-ready on GitHub Pages.

**Architecture:** Vendor `katex.min.js`, `katex.min.css`, and fonts into `core/vendor/katex/`. Add `tex(str, displayMode)` in `core/math.js` with fallback to plain text if KaTeX is absent, and call `renderMath()` in `core/viewer.js` after updating step HTML.

**Tech Stack:** KaTeX (self-hosted), Vanilla ES Modules.

## Global Constraints
- Zero external CDN requests; all fonts/CSS/JS must load locally from `core/vendor/katex/`.

## Review Focus
- KaTeX font paths must resolve cleanly from nested module paths (`maths/<topic>/`).
- Long display equations must scroll horizontally inside `.math-block` on mobile (`<= 640px`).

---

### Task 1: Vendor KaTeX & Update `core/math.js`
**Files:**
- Create: `core/vendor/katex/` (self-hosted bundle)
- Modify: `core/math.js`
- Modify: `core/viewer.js`

- [ ] **Step 1: Add self-hosted KaTeX assets into `core/vendor/katex/`**
- [ ] **Step 2: Export `renderMathIn(container)` from `core/math.js` and invoke it in `core/viewer.js`**
- [ ] **Step 3: Verify offline rendering and mobile overflow, then commit**
