# Milestone 14: Home Hub "Continue Learning" & Review Filter

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Help returning students resume immediately with a **"Continue Where You Left Off"** card on the home hub and a **"Flagged for Review"** filter pill.

**Architecture:** Record `qcepta_last_visited` (`{ moduleId, questionId, shortTitle, timestamp }`) in `core/viewer.js` whenever a question loads. Update `index.html` to render a resume banner (using `safeGet`/`safeSet`) when `qcepta_last_visited` is present, and add a `Flagged` filter pill that filters `MODULES` to modules with `getReviewCount(m.id) > 0`.

**Tech Stack:** Vanilla ES Modules, `core/storage.js`, `localStorage`.

## Global Constraints
- Must degrade gracefully when `localStorage` is blocked (`safeGet`/`safeSet` from `core/storage.js`).
- Must refresh on `pageshow` (`e.persisted`) when returning via browser Back button.

---

### Task 1: Track Last Visited Question in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`
- Test: `tests/storage.test.mjs`

- [ ] **Step 1: Persist `qcepta_last_visited` via `safeSet` in `loadQuestion()`**
- [ ] **Step 2: Add unit test verifying `readLastVisited()` handles missing/corrupt data safely**

### Task 2: Resume Banner & Review Filter on `index.html`
**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add `.resume-banner` card above the module grid when `qcepta_last_visited` points to a valid module in `MODULES`**
- [ ] **Step 2: Add `Flagged` filter pill to `#filter-pills` showing modules with flagged review items**
- [ ] **Step 3: Ensure `pageshow` updates the resume banner and filter counts**
- [ ] **Step 4: Run `node --test tests/*.test.mjs` and commit**
