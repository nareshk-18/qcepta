# Milestone 2: Richer 3D Visual Cues

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve 3D depth perception with vector arrowheads, an optional `XY` reference grid, and depth-aware point/label dimming.

**Architecture:** Enhance `Scene3DRenderer` in `core/scene3d.js` with `arrow3D()`, `drawGrid()`, and `projectWithDepth()` returning `{ x, y, depth }`. Expose declarative `scene.grid` and `scene.arrows` options.

**Tech Stack:** HTML5 Canvas 2D projection, Vanilla ES Modules.

## Global Constraints
- Zero external dependencies; 60fps smooth dragging on mobile.

## Review Focus
- Arrowhead wings must scale cleanly and not invert when a vector points directly toward/away from the camera.
- Reference grid must respect light/dark theme contrast.
- Depth-dimmed labels must remain readable (`alpha >= 0.45`).

---

### Task 1: Depth-Aware Projection & `arrow3D` Primitive
**Files:**
- Modify: `core/scene3d.js`
- Test: `tests/scene3d.test.mjs`

- [ ] **Step 1: Write test verifying `project()` returns finite `{ x, y, depth }` and `arrow3D` handles zero-length vectors safely**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Update `project()`, add `arrow3D()`, and apply depth dimming in `point3D()`**
- [ ] **Step 4: Run test to verify pass**

### Task 2: `XY` Reference Grid & Declarative Integration
**Files:**
- Modify: `core/scene3d.js`
- Modify: `maths/direction-cosines/data.js`

- [ ] **Step 1: Add `drawGrid(c, halfSize, step)` and `sceneSpec.grid` / `ray` arrowhead support**
- [ ] **Step 2: Enable `grid` toggle on cube/lines questions in `maths/direction-cosines/data.js`**
- [ ] **Step 3: Run `node --check` and `node --test`, then commit**
