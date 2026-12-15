# Milestone 6: New Module — 3D Vectors (`maths/vectors-3d/`)

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive **3D Vectors** module covering dot product projection, cross product ($\vec{a} \times \vec{b}$) normal & parallelogram area, and scalar triple product volume.

**Architecture:** Extend `Scene3DRenderer` with `parallelogram` and `parallelepiped` primitives, add `maths/vectors-3d/index.html` and `maths/vectors-3d/data.js`, and register the module in `modules.js`.

**Tech Stack:** Vanilla ES Modules, `core/viewer.js`, `core/scene3d.js`.

## Global Constraints
- Reuse `core/styles.css`, `core/viewer.js`, and `core/scene3d.js` without duplicating UI code.

---

### Task 1: Add Parallelogram & Parallelepiped Primitives to `core/scene3d.js`
**Files:**
- Modify: `core/scene3d.js`
- Test: `tests/scene3d.test.mjs`

- [ ] **Step 1: Add unit test for `drawParallelogram` and `drawParallelepiped` vertex math**
- [ ] **Step 2: Implement primitives and declarative `scene.parallelogram` / `scene.parallelepiped` support**

### Task 2: Create `maths/vectors-3d/` & Register in `modules.js`
**Files:**
- Create: `maths/vectors-3d/index.html`
- Create: `maths/vectors-3d/data.js`
- Modify: `modules.js`

- [ ] **Step 1: Author 6–8 interactive 3D vector problems in `maths/vectors-3d/data.js`**
- [ ] **Step 2: Create `maths/vectors-3d/index.html` shell and register in `modules.js`**
- [ ] **Step 3: Validate ES modules and commit**
