# Milestone 8: New Module — Conic Sections (`maths/conic-sections/`)

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive **3D Conic Sections** module with a live plane-tilt slider slicing a 3D double cone to transition smoothly between Circle, Ellipse, Parabola, and Hyperbola.

**Architecture:** Add a 3D cone-plane intersection curve sampler (`drawConicSlice`) in `core/scene3d.js` and use Milestone 3's `sandbox` slider in `maths/conic-sections/data.js` to animate the tilt angle $\theta$ and eccentricity $e$.

**Tech Stack:** Vanilla ES Modules, `core/viewer.js`, `core/scene3d.js`.

## Global Constraints
- Depends on Milestone 3 (`sandbox` parameter support).

---

### Task 1: Cone–Plane Intersection Renderer in `core/scene3d.js`
**Files:**
- Modify: `core/scene3d.js`
- Test: `tests/conics.test.mjs`

- [ ] **Step 1: Write unit tests for conic classification (`circle`, `ellipse`, `parabola`, `hyperbola`) and eccentricity calculation**
- [ ] **Step 2: Implement `drawConicSlice` in `core/scene3d.js`**

### Task 2: Create `maths/conic-sections/` & Register in `modules.js`
**Files:**
- Create: `maths/conic-sections/index.html`
- Create: `maths/conic-sections/data.js`
- Modify: `modules.js`

- [ ] **Step 1: Create interactive conic-slicing explorer + worked problems in `maths/conic-sections/data.js`**
- [ ] **Step 2: Create `maths/conic-sections/index.html` and register in `modules.js`**
- [ ] **Step 3: Run all tests and commit**
