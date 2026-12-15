# Milestone 7: New Module — Lines & Planes in 3D (`maths/lines-and-planes/`)

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive **Lines & Planes in 3D** module covering angle between two planes, line–plane intersection, foot of perpendicular, and shortest distance between skew lines.

**Architecture:** Extend `Scene3DRenderer` with multi-plane (`planes: []`) and perpendicular-drop segment rendering, create `maths/lines-and-planes/index.html` and `data.js`, and register in `modules.js`.

**Tech Stack:** Vanilla ES Modules, `core/viewer.js`, `core/scene3d.js`.

## Global Constraints
- Reuse `core/` modules cleanly; zero external dependencies.

---

### Task 1: Multi-Plane & Skew-Line Distance Visuals in `core/scene3d.js`
**Files:**
- Modify: `core/scene3d.js`

- [ ] **Step 1: Support `scene.planes` (array of planes with distinct colors/offsets)**
- [ ] **Step 2: Support highlighted shortest-distance normal segment between skew lines**

### Task 2: Create `maths/lines-and-planes/` & Register in `modules.js`
**Files:**
- Create: `maths/lines-and-planes/index.html`
- Create: `maths/lines-and-planes/data.js`
- Modify: `modules.js`

- [ ] **Step 1: Author 6–8 interactive problems in `maths/lines-and-planes/data.js`**
- [ ] **Step 2: Create `maths/lines-and-planes/index.html` and register in `modules.js`**
- [ ] **Step 3: Validate and commit**
