# Milestone 10: Step-Synced Visuals & Calculus Rise/Run

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the canvas teach step-by-step by syncing layer visibility to the active proof step (`step.layers` / `step.scene`) and adding Rise/Run slope triangles + Secant-to-Tangent (`h → 0`) visuals to Differentiation.

**Architecture:** Extend `core/viewer.js` so each step can optionally declare `layers` (a map of `toggleId -> boolean` applied when that step is revealed) or a `scene` patch. In `maths/differentiation/data.js`, upgrade `curveScene()` to draw a **Rise/Run right triangle** (`Δx`, `Δy`) at `(x₀, y₀)` and add a `h` (secant step) slider on key problems so students watch the secant collapse into the tangent.

**Tech Stack:** Vanilla ES Modules, HTML5 Canvas 2D/3D.

## Global Constraints
- Existing questions without `step.layers` or `step.scene` must continue showing all default-on layers unchanged.
- Every slider step must pass `tests/modules-data.test.mjs` with zero `NaN`/`Infinity`.

---

### Task 1: Step-Synced Layer Progression in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`
- Test: `tests/step-sync.test.mjs`

- [ ] **Step 1: Write unit test for `resolveStepLayers(q, revealedSteps)` helper**
- [ ] **Step 2: Implement `resolveStepLayers()` and wire it into `renderSteps()` / `btnNextStep` / `btnShowAll` in `core/viewer.js`**
- [ ] **Step 3: Add `step.layers` progression to Straight Lines Q1, Q3, Q9 and Direction Cosines Q1, Q2, Q7**

### Task 2: Rise/Run Slope Triangle & Secant → Tangent (`h → 0`) in `maths/differentiation/data.js`
**Files:**
- Modify: `maths/differentiation/data.js`
- Test: `tests/diff-and-lines.test.mjs`

- [ ] **Step 1: Update `curveScene()` to draw the Rise/Run triangle (`Δx`, `Δy`) at `(x₀, y₀)`**
- [ ] **Step 2: Add a Secant → Tangent (`h`) slider to Q5 and Q9 showing both the secant line through `(x₀, y₀)` & `(x₀+h, f(x₀+h))` and the limiting tangent line**
- [ ] **Step 3: Run full test suite (`node --test tests/*.test.mjs`) and commit**
