# Milestone 3: Interactive "Try Your Own Values" Sandbox

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Allow learners to adjust problem parameters (e.g., ray `(l, m, n)` or triangle vertices) with live sliders/inputs and watch the 3D scene and algebraic steps update in real time.

**Architecture:** Add an optional `sandbox` schema (`params` + `compute(values)`) to question objects in `data.js`. When present, `core/viewer.js` renders a compact parameter bar below the canvas and re-evaluates `compute(values)` on input.

**Tech Stack:** Vanilla ES Modules, HTML range/number inputs.

## Global Constraints
- Existing static questions without `sandbox` must continue working unchanged.

## Review Focus
- Zero vector `(0, 0, 0)` input must be guarded against division-by-zero (`NaN`).
- Reset button must restore default parameter values.
- Mobile sliders must be at least `40px` tap-height and not trigger horizontal scroll.

---

### Task 1: Declarative `sandbox` Support in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`
- Modify: `core/styles.css`

- [ ] **Step 1: Add `.sandbox-bar` styles to `core/styles.css`**
- [ ] **Step 2: Implement `renderSandbox(q)` in `core/viewer.js` to bind sliders/inputs to `q.sandbox.compute(values)` and re-render scene + steps**

### Task 2: Add Live Sandbox to Questions 1, 4, and 7 in `maths/direction-cosines/data.js`
**Files:**
- Modify: `maths/direction-cosines/data.js`
- Test: `tests/sandbox.test.mjs`

- [ ] **Step 1: Write unit test verifying `compute()` outputs valid finite numbers and non-empty steps even for edge inputs**
- [ ] **Step 2: Implement `sandbox` on Q1 (custom ray direction ratios) and Q7/Q8 (custom vertex coordinates)**
- [ ] **Step 3: Run tests and commit**
