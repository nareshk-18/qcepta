# Milestone 12: Step-to-Graph Feedback, Decluttered Toolbars & Onboarding

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make step-by-step visual changes unmistakable, add a `Step X / Y` counter + `Reset` steps button, declutter the question header into a `Study | Practice` segmented switch with compact icon actions, and add a dismissible onboarding tip.

**Architecture:** Update `core/shell.js` markup and `core/styles.css` tokens/components, then wire the step counter, active step highlight, visual update caption/pulse, `Reset` button, and dismissible tip (`qcepta_tip_dismissed`) in `core/viewer.js`. Preserve all existing element IDs checked by `tests/shell.test.mjs`.

**Tech Stack:** Vanilla ES Modules, CSS3 transitions, `localStorage`.

## Global Constraints
- Must pass `tests/shell.test.mjs` (no inline `style` attributes in `core/shell.js` markup, all required IDs present once).
- Zero external dependencies; works offline and on mobile (`<= 640px`).

## Review Focus
- Clicking `Reset` steps must reset `revealedSteps = 1`, restore Step 1's `step.layers`, and hide `answerBanner`.
- `Study | Practice` segmented switch must keep `practiceMode` state synchronized with `btn-practice-mode` / `quizContainer`.
- Visual pulse animation must not cause layout shift on mobile or desktop.

---

### Task 1: Shell & CSS Updates (`core/shell.js`, `core/styles.css`)
**Files:**
- Modify: `core/shell.js`
- Modify: `core/styles.css`
- Test: `tests/shell.test.mjs`

- [ ] **Step 1: Add `#step-counter`, `#btn-reset-steps`, `#visual-caption`, `#onboarding-tip`, and `.mode-switch` / `.icon-pill` to `core/shell.js` (no inline `style` attributes)**
- [ ] **Step 2: Add styles for `.step-box.active-step`, `.visual-caption`, `.canvas-wrap.pulse`, `.mode-switch`, `.icon-pill`, and `.onboarding-tip` in `core/styles.css`**
- [ ] **Step 3: Run `node --test tests/shell.test.mjs` to verify shell contract passes**

### Task 2: Wire Step Feedback, Reset & Onboarding in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`
- Test: `tests/step-sync.test.mjs`

- [ ] **Step 1: Highlight the newest revealed step (`.active-step`), update `#step-counter` (`Step X / Y`), and wire `#btn-reset-steps`**
- [ ] **Step 2: Update `#visual-caption` and trigger a brief `.pulse` on `.canvas-wrap` whenever `syncStepLayers` changes `layerState`**
- [ ] **Step 3: Wire `#onboarding-tip` dismiss button persisted in `qcepta_tip_dismissed`**
- [ ] **Step 4: Run `node --test tests/*.test.mjs` and commit**
