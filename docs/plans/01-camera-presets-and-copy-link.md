# Milestone 1: Camera Presets, Zoom Controls & Copy Link

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add one-tap 3D camera view presets (`Iso`, `XY`, `XZ`, `YZ`), `+` / `−` zoom buttons, an `Auto-Rotate` toggle, and a `Copy Link` button for sharing `#q=<n>` URLs.

**Architecture:** Extend `Scene3DRenderer` in `core/scene3d.js` with `setView(yaw, pitch)`, `setZoom(nextZoom)`, and `toggleAutoRotate()` using `requestAnimationFrame`. Wire toolbar controls in `core/viewer.js` and `maths/direction-cosines/index.html` with mobile-friendly button sizing in `core/styles.css`.

**Tech Stack:** Vanilla ES Modules, HTML5 Canvas, CSS Grid/Flexbox, Clipboard API.

## Global Constraints
- Zero external dependencies; must work offline and on GitHub Pages.
- Touch targets on mobile (`<= 640px`) must remain `>= 40px` height or cleanly grouped without horizontal page overflow.

## Review Focus
- `Auto-Rotate` must stop automatically when the user drags the canvas or clicks `Reset 3D View` so it never fights manual orbit.
- `zoom` must stay clamped to `[0.6, 2.0]` from both `+`/`−` buttons and pinch/wheel.
- `Copy Link` must handle `navigator.clipboard` unavailability (e.g., insecure `file://` context) gracefully without throwing.
- Switching questions must reset camera presets cleanly and stop or preserve auto-rotate predictably.
- Rapid clicks on `Auto-Rotate` must not spawn multiple `requestAnimationFrame` loops.

---

### Task 1: Camera Presets, Zoom & Auto-Rotate in `Scene3DRenderer`

**Files:**
- Modify: `core/scene3d.js`
- Test: `tests/scene3d.test.mjs` (Node ES module unit test with minimal mock canvas)

**Interfaces:**
- Produces:
  - `Scene3DRenderer.prototype.setView(yaw, pitch)`
  - `Scene3DRenderer.prototype.setZoom(nextZoom)`
  - `Scene3DRenderer.prototype.toggleAutoRotate(forceState?: boolean): boolean`
  - `Scene3DRenderer.prototype.stopAutoRotate(): void`

- [ ] **Step 1: Write failing unit tests for `setView`, `setZoom`, and `toggleAutoRotate`**
- [ ] **Step 2: Run `node --test tests/scene3d.test.mjs` and confirm FAIL**
- [ ] **Step 3: Implement `setView`, `setZoom`, `toggleAutoRotate`, `stopAutoRotate` in `core/scene3d.js` (stopping auto-rotate on pointerdown & resetCamera)**
- [ ] **Step 4: Run `node --test tests/scene3d.test.mjs` and confirm PASS**

### Task 2: Toolbar UI & Copy Link in `core/viewer.js`, `core/styles.css`, and `maths/direction-cosines/index.html`

**Files:**
- Modify: `core/styles.css`
- Modify: `core/viewer.js`
- Modify: `maths/direction-cosines/index.html`

**Interfaces:**
- Consumes: `setView`, `setZoom`, `toggleAutoRotate` from `Scene3DRenderer`
- Optional DOM IDs wired in `viewer.js`: `btn-view-iso`, `btn-view-xy`, `btn-view-xz`, `btn-view-yz`, `btn-zoom-in`, `btn-zoom-out`, `btn-auto-rotate`, `btn-copy-link`

- [ ] **Step 1: Add compact `.cam-toolbar` and `.btn-sm` styles to `core/styles.css` (with mobile wrap support)**
- [ ] **Step 2: Add the camera preset, zoom, auto-rotate, and Copy Link buttons to `maths/direction-cosines/index.html`**
- [ ] **Step 3: Wire event handlers in `core/viewer.js` (checking element existence safely so future modules remain flexible)**
- [ ] **Step 4: Run `node --check` on all JS files and `node --test tests/scene3d.test.mjs`**
- [ ] **Step 5: Commit Milestone 1**
