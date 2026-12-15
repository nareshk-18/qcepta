# Milestone 4: Practice / Quiz Mode & Review Bookmarks

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a **"Test Yourself"** mode (hiding steps/answer until checked) and a **"Flag for Review"** bookmark persisted in `localStorage` and shown on the home hub.

**Architecture:** Add an optional `quiz` object (`type: 'mcq' | 'numeric'`, `options`, `correct`, `tolerance`) to questions. Extend `core/viewer.js` with mode toggle, answer checking, and `qcepta_review_<moduleId>` storage, and update `index.html` to show review badges.

**Tech Stack:** Vanilla ES Modules, `localStorage`.

## Global Constraints
- Must not break existing "Study Mode" default experience.

## Review Focus
- Numeric answers like `4/3`, `1.333`, or `60` must be parsed/compared with tolerance.
- Switching between Study Mode and Practice Mode must not lose current question state.

---

### Task 1: Practice Mode & Review Bookmark in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`
- Modify: `core/styles.css`
- Modify: `maths/direction-cosines/index.html`

- [ ] **Step 1: Add Practice Mode toggle, Quiz card UI, and Flag for Review checkbox**
- [ ] **Step 2: Persist flagged questions in `localStorage` under `qcepta_review_<moduleId>`**

### Task 2: Quiz Definitions & Home Hub Review Badge
**Files:**
- Modify: `maths/direction-cosines/data.js`
- Modify: `index.html`
- Test: `tests/quiz.test.mjs`

- [ ] **Step 1: Add `quiz` metadata to all 8 Direction Cosines questions**
- [ ] **Step 2: Show review count badge on module cards in `index.html`**
- [ ] **Step 3: Run tests and commit**
