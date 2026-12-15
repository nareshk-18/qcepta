# Milestone 15: Quick Formula Sheet Drawer, Canvas Expand & Color-Coded Step Dots

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an in-module **Quick Formula Sheet** slide-over drawer (`#btn-formulas`), a **Canvas Fullscreen (`⤢`)** expand toggle on `.visual-card`, and **color-coded step dots** linking each step to its visual layer.

**Architecture:** Create `core/formulas.js` with curated KaTeX formula groups per module ID (plus optional `moduleData.formulas` override). Add `#btn-formulas`, `#formula-drawer`, `#formula-backdrop`, and `#btn-expand-canvas` to `core/shell.js`, style them in `core/styles.css`, and wire them in `core/viewer.js` (triggering `renderer.render()` on expand/collapse so HiDPI canvas dimensions stay sharp).

**Tech Stack:** Vanilla ES Modules, KaTeX, CSS Grid/Fixed Overlay.

## Global Constraints
- Must pass `tests/shell.test.mjs` (no inline `style` attributes in `core/shell.js`) and `tests/offline.test.mjs` (`./core/formulas.js` added to `sw.js`).
- Pressing `Escape` must close either the Formula Drawer or Expanded Canvas.

---

### Task 1: Quick Formula Sheet (`core/formulas.js`, `core/shell.js`, `core/styles.css`, `core/viewer.js`)
**Files:**
- Create: `core/formulas.js`
- Modify: `sw.js`, `core/shell.js`, `core/styles.css`, `core/viewer.js`
- Test: `tests/formulas.test.mjs`

- [ ] **Step 1: Write unit test in `tests/formulas.test.mjs` verifying every module in `modules.js` has curated formula groups**
- [ ] **Step 2: Create `core/formulas.js` with `getModuleFormulas(moduleId)` and precache it in `sw.js`**
- [ ] **Step 3: Add `#btn-formulas`, `#formula-drawer`, `#formula-backdrop` to `core/shell.js` and styles to `core/styles.css`**
- [ ] **Step 4: Wire open/close/`Escape` + `renderMathIn` in `core/viewer.js`**

### Task 2: Canvas Fullscreen (`⤢`) & Color-Coded Step Dots
**Files:**
- Modify: `core/shell.js`, `core/styles.css`, `core/viewer.js`

- [ ] **Step 1: Add `#btn-expand-canvas` (`⤢`) to `.visual-head` in `core/shell.js` and `.visual-card.expanded` overlay styles in `core/styles.css`**
- [ ] **Step 2: Wire `#btn-expand-canvas` in `core/viewer.js` to toggle `.expanded`, update button label (`⤢` / `✕`), and call `drawCurrentScene()`**
- [ ] **Step 3: Add `.step-dot` styling and render color dots in `renderSteps()` when `s.dot` or `s.layers` matches a legend/layer color**
- [ ] **Step 4: Run `node --test tests/*.test.mjs` and push to `main`**
