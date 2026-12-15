# Milestone 11: Concept Visuals for Matrices & Trigonometry

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add interactive 3D plane-intersection visuals to **Matrices** (linear systems Q10–Q12) and interactive **Unit Circle + Triangle (`A + B + C = π`)** visuals to **Trigonometry**.

**Architecture:** Keep `visual: 'text'` off for `matrices` and `trigonometry-transformations` in `modules.js` (since `viewer.js` already toggles `.no-visual` per-question based on `Boolean(q.scene)`!). Add 3D `planes` + solution `point` scenes to Matrices Q10–Q12 (unique point vs inconsistent parallel/prism planes in Q11), and add a reusable `trigCircleScene(A_deg, B_deg)` 2D unit-circle + inscribed triangle visual to Trigonometry Q1–Q14 (with live `A`, `B` sliders on Q1 & Q12).

**Tech Stack:** Vanilla ES Modules, `core/scene3d.js`, `core/viewer.js`.

## Global Constraints
- Preserve all existing algebraic proofs and tests (`tests/matrices.test.mjs`, `tests/trigonometry.test.mjs`, `tests/modules-data.test.mjs`).

---

### Task 1: 3D Plane Intersection Visuals for Matrices (Q10–Q12)
**Files:**
- Modify: `maths/matrices/data.js`
- Modify: `modules.js`

- [ ] **Step 1: Add `systemPlanesScene(A, b, sol)` helper in `maths/matrices/data.js` rendering the 3 planes `a₁x+b₁y+c₁z=d₁` and their intersection point (or gap for Q11 inconsistent system)**
- [ ] **Step 2: Attach 3D scenes to Q10(i)–(vi), Q11(i), and Q12(i)–(iv), and remove `visual: 'text'` from `matrices` in `modules.js`**

### Task 2: Interactive Unit Circle & Triangle Visuals for Trigonometry
**Files:**
- Modify: `maths/trigonometry-transformations/data.js`
- Modify: `modules.js`
- Test: `tests/trigonometry.test.mjs`

- [ ] **Step 1: Add `triangleCircleScene(Adeg, Bdeg)` helper drawing the unit circle, triangle vertices on the circle, and angle arcs**
- [ ] **Step 2: Attach `triangleCircleScene` to Q1–Q14 + live `A, B` sliders on Q1 & Q12, and remove `visual: 'text'` from `trigonometry-transformations` in `modules.js`**
- [ ] **Step 3: Run full test suite (`node --test tests/*.test.mjs`) and commit**
