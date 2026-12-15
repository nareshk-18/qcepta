# Milestone 13: Mobile Question Drawer & Sticky Thumb Bar

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate mobile vertical clutter by collapsing the sidebar question list into a compact 1-line picker + slide-over drawer on `<= 960px`, and adding a sticky bottom thumb bar (`← Prev`, `Next Step`, `Next →`) on `<= 640px`.

**Architecture:** Add a `.mobile-qbar` trigger, `.drawer-backdrop`, and `.mobile-action-bar` to `core/shell.js`, style the slide-over drawer and sticky bottom bar in `core/styles.css`, and wire drawer open/close + mobile action mirror buttons in `core/viewer.js`.

**Tech Stack:** Vanilla ES Modules, CSS Grid/Flexbox, ARIA drawer attributes.

## Global Constraints
- Desktop (`> 960px`) keeps the persistent left sidebar unchanged.
- All mobile interactive targets must be `>= 40px` height with zero horizontal overflow.

## Review Focus
- Selecting a question inside the mobile drawer must close the drawer automatically and focus the question.
- Pressing `Escape` or tapping the backdrop must close the drawer.
- Sticky bottom bar must add bottom padding to `.main` on mobile so it never covers the intuition box or footer.

---

### Task 1: Drawer & Sticky Bar Markup + Styles
**Files:**
- Modify: `core/shell.js`
- Modify: `core/styles.css`
- Test: `tests/shell.test.mjs`

- [ ] **Step 1: Add `#btn-open-drawer`, `#btn-close-drawer`, `#drawer-backdrop`, and `.mobile-action-bar` (`#btn-mob-prev`, `#btn-mob-next-step`, `#btn-mob-next`) to `core/shell.js`**
- [ ] **Step 2: Add responsive `@media (max-width: 960px)` drawer and `@media (max-width: 640px)` sticky bottom bar styles to `core/styles.css`**

### Task 2: Wire Drawer & Mobile Thumb Bar in `core/viewer.js`
**Files:**
- Modify: `core/viewer.js`

- [ ] **Step 1: Wire `#btn-open-drawer`, `#btn-close-drawer`, `#drawer-backdrop`, and `Escape` key**
- [ ] **Step 2: Sync `#btn-mob-prev`, `#btn-mob-next-step`, `#btn-mob-next` disabled states and click handlers with the primary buttons**
- [ ] **Step 3: Run `node --test tests/*.test.mjs` and commit**
