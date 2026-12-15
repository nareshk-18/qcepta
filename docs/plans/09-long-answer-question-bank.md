# Milestone 9: Long-Answer Question Bank (from `docs/3303.pdf`)

**Goal:** Add every long-answer question in `docs/3303.pdf` to qcepta. Each one gets a guided step-by-step solution, a final answer, an intuition note, and (where there is a definite answer) a Test Yourself quiz.

**Architecture:** One module per PDF chapter, reusing `core/viewer.js` + `data.js` shells. The viewer is currently 3D-canvas-only, so it needs a **text-only layout** (for Matrices, Trigonometry, Differentiation) and a **2D/XY mode** (for Straight Lines) before content goes in.

**Tech Stack:** Vanilla ES Modules, `core/viewer.js`, `core/scene3d.js`, `core/math.js` (`tex()` + self-hosted KaTeX), `node:test`.

---

## 0. Source Inventory

| PDF chapter | Status in app | Questions in PDF | Entries after flattening sub-parts | Visual |
| :--- | :--- | :--- | :--- | :--- |
| Direction Cosines & Ratios | **Already done**: `maths/direction-cosines/` Q1–Q8 match the PDF one-to-one | 8 | 0 new | 3D (existing) |
| Matrices | New module `matrices` | 12 | 20 (19 after dedupe) | Text-only |
| Product of Vectors | New module `product-of-vectors` | 11 | 13 | 3D where useful |
| Trigonometry up to Transformations | New module `trigonometry-transformations` | 25 | 34 | Text-only |
| Differentiation | New module `differentiation` | 13 | 13 | Text-only |
| Straight Lines | New module `straight-lines` | 17 | 25 | 2D (XY-locked) |
| **Total** | | **86** | **105 new** | |

**Flattening rule:** each lettered sub-part (i), (ii)… becomes its own question entry. Exceptions: a single statement with two results (Vectors Q6, Q7, Q11; Trig Q20) stays as one entry.

**Duplicates and overlaps in the PDF (fix before authoring):**
- Matrices 12(ii) and 12(iv) are the same system. Keep one entry and note it in the step text.
- Matrices 10(vi) and 12(iii) are the same system with different tasks (solve by 3 methods vs. consistency check). Keep both and cross-reference them in the intuition notes.
- Product of Vectors Q1(i) overlaps `lines-and-planes` Q5 (skew lines). Keep it in the new module: the PDF's lines are general and the existing ones are axis-aligned.

---

## 1. Data Conventions (all new modules)

Same schema as `maths/vectors-3d/data.js`, plus four optional fields:

```js
{
  id: 14,                       // sequential integer: keeps #q=<n> links and progress storage working
  ref: 'Q10 (iv)',              // NEW: the PDF's numbering, shown in the question badge
  section: 'Solving Linear Systems', // NEW: sidebar group; consecutive, all-or-none per module
  shortTitle: 'Cramer / Inverse / Gauss–Jordan (iv)',
  tag: 'Linear Systems • 3 Methods',
  question: 'Solve … \\(x - y + 3z = 5\\) …',   // KaTeX delimiters render in question text
  scene: undefined,             // omitted → text-only layout (NEW)
  quiz: { type: 'mcq', … },    // optional; omit for pure "show that" proofs
  steps: [{ group: "Cramer's Rule", title: 'Step 1: Δ', body: tex(...) }],  // `group` NEW
  answer: tex('x = 1,\\ y = 2,\\ z = 3'),
  intuition: '…'
}
```

**Quiz policy:**
- Numeric answer (distance, angle, value of k or p) → `numeric` with a tolerance.
- Tuple answer such as (x, y, z), a point or an equation → `mcq` with 4 options, using plausible wrong answers such as sign slips.
- "Show that / prove" → no quiz by default. Add an `mcq` on the key step only where one exists (for example "what is the factor taken out of R1?").

---

## Task 1: Viewer Infrastructure

**Files:** `core/viewer.js`, `core/styles.css`, `core/scene3d.js`, `tests/scene3d.test.mjs`, new `tests/viewer-layout.test.mjs` (if testable without a DOM; otherwise a manual check)

- [x] **1a. Text-only layout.** When `q.scene` is missing, add a `no-visual` class to `.content-grid`. That class hides `.visual-card` and the camera toolbar and makes the solution card full width. Skip `renderer.render` and the canvas `aria-label`. This must toggle per question, because a module can mix the two.
- [x] **1b. PDF reference badge.** Show `Question 14 of 20 • Q10 (iv) • Linear Systems` when `q.ref` is set.
- [x] **1c. Step groups.** When consecutive steps share a `group`, render a small heading before the first one. Matrices Q10 needs this for its three methods. "Next Step" still reveals one step at a time.
- [x] **1d. 2D mode.** Add `scene.view: 'xy'` to lock the camera top-down: disable orbit and auto-rotate, hide the Iso/XZ/YZ presets, keep zoom. Add a `lines2d` primitive, `{ a, b, c, colorKey, label, labelAt: 'start' | 'end', toggleId }`, which draws `ax + by + c = 0` clipped to the grid. The existing `points` and `triangle` primitives cover vertices, circumcentre and orthocentre.
  - *Done:* `scene.extent` (data units mapped onto the ±1.5 world box) lets scenes use real coordinates like (13, 2). With `extent` set, `triangle` draws at its true coordinates instead of auto-fitting. Set `axes` and `grid.halfSize` in the same data units. The card heading and hint switch to 2D wording.
- [x] **1e. Long sidebar.** A flat list of every question was hard to use, so the sidebar now groups questions by `section` into collapsible groups (only the current one open, each with a done count). Modules with more than 8 questions get a filter box (`core/nav.js`). At 960 px and below the list folds behind a "Questions • N of M" bar, so the question shows first. Modules with more than 12 questions must have sections (`tests/modules-data.test.mjs`).
- [x] **1f. Content-integrity test**, merged into the existing `tests/modules-data.test.mjs`, which already checked ids, required fields and `problemCount`. Added checks: `ref`/`group` types, `scene.view`, valid quiz type, unique MCQ options, and balanced braces in every LaTeX segment. For every module in `MODULES`, import its `data.js` and assert:
  - ids are unique, sequential integers
  - required fields are present
  - `quiz.correct` is valid (in range for `mcq`, finite for `numeric`)
  - `{`/`}` balance in every `tex()` string
  - `problemCount` in `modules.js` equals `questions.length`

## Task 2: Matrices (`maths/matrices/`), 19 entries, text-only — Done

- [x] Q1 (A⁻¹ = adj A / det A, general proof) and Q2–Q9 (determinant identities). Write the steps as row/column operations, with each operation shown as `R_1 \to R_1 + R_2 + R_3` in the step title.
- [x] Q10 (i)–(vi): one entry per system. Steps are grouped **Cramer's Rule → Matrix Inversion → Gauss–Jordan**. Quiz: `mcq` on (x, y, z).
- [x] Q11 (i): Gauss–Jordan reduction ends in a `0 = k` row. Quiz: `mcq` (unique / infinite / none).
- [x] Q12 (i)–(iii), with (iv) deduplicated: consistency by rank, then the general solution with a parameter where infinite.
- [ ] **Verification test** (`tests/content-matrices.test.mjs`): solve every system numerically and compare with `quiz.correct` options. Check each determinant identity at 20 random (a, b, c) triples.

- *Done notes:*
  - `core/matrix.js` holds exact-fraction helpers. Q10–Q12 build their Cramer, adjoint and Gauss–Jordan steps from the matrix plus a list of row operations, so the displayed matrices always follow from the stated operations.
  - `tests/matrices.test.mjs` checks every identity at random points, every quiz value, every system answer and distractor, every Gauss–Jordan sequence, and the rank claims.
  - Identity proofs use a substitution quiz: evaluate at (a, b, c) = (1, 2, 3).
  - Each module registers itself as it lands (`modules.js`, `sw.js` `MODULE_DIRS`, hub preview), because the offline and data tests require every listed module to be precached and complete. The new `visual: 'text'` field changes the hub button to "Open Lab".
  - CSS fix: `.main` and grid children get `min-width: 0`, so wide determinants scroll inside their box on phones instead of being cut off.

## Task 3: Product of Vectors (`maths/product-of-vectors/`), 13 entries, mixed — Done

- [x] Q1 (i) skew lines and (ii) distance between AB and CD: 3D with the `twoLines`/`extraLines` primitives plus a common-perpendicular segment. Numeric quiz.
- [x] Q2 (i), (ii) vector triple product proofs: text-only, or vectors a, b, c with b×c shown.
- [x] Q3 plane through 3 points: `points` + `planes`. Q5 plane through the intersection of two planes: `planes`.
- [x] Q4 altitudes concurrent: `triangle` + 3 altitude segments meeting at H.
- [x] Q6, Q7, Q8 numeric |(a×b)×c| etc.: vectors scene + numeric quiz.
- [x] Q9 coplanarity, Q10 tetrahedron volume (reuse `parallelepiped` and draw the tetrahedron edges inside it), Q11 four-vector identity (text-only).
- [x] **Verification test:** compute every numeric answer with small vector helpers and compare.
- *Done notes:*
  - No new scene primitives were needed. `scene.extent` plus `planes` (origin, size), `extraLines`, `points`, `vectors`, `triangle` and `parallelepiped` cover every scene. Q2 (i), (ii), Q8 and Q11 are text-only.
  - Cross-product expansions are generated from the numbers.
  - `tests/product-of-vectors.test.mjs` checks the transcribed inputs, every numeric answer, every MCQ distractor, the scene geometry (perpendicular feet, altitudes meeting at O, coplanar points, results lying in their planes) and the general identities at random vectors.
  - The page uses the generated shell from `core/shell.js`. `sw.js` cache is at v4.

## Task 4: Trigonometry up to Transformations (`maths/trigonometry-transformations/`), 34 entries, text-only — Done

- [x] Q1–Q9, Q11–Q14: conditional identities (A + B + C = π, 2S, 3π/2, π/2, 0). Use a consistent step pattern: pair the terms → sum-to-product → substitute the constraint → simplify.
- [x] Q10 (i), (ii); Q16 (i)–(iii); Q19 (i)–(iv); Q21 (i)–(iii); Q22 (i), (ii) as separate entries. "Hence deduce" parts reference the earlier entry in the step text.
- [x] Q15, Q17, Q18, Q20, Q23, Q24, Q25.
- [x] Quiz: `numeric` for value results (Q17 = 1/16, Q19 (iii) = 3/16, Q20, Q21, Q22, Q23 = 5/16). No quiz for pure identities.
- [x] **Verification test:** for each identity, sample 50 random angle sets that satisfy the stated constraint (for example C = π − A − B) and check that LHS ≈ RHS. Evaluate every numeric product directly.
- *Done notes:*
  - All 34 parts, in six sidebar sections. Every identity and value was checked numerically first, and none of the PDF statements has a misprint.
  - Every question has a quiz. Identities ask for one side evaluated at a simple angle set that satisfies the condition (for example A = B = C = 60°), value questions ask for the value, and four questions use key-step MCQs.
  - `tests/trigonometry.test.mjs` re-states each identity and checks it on 50 random angle sets that satisfy its condition, and it recomputes every quiz answer.
  - **Mobile formulas:** `core/math.js` `stackLongMath()` stacks long display formulas at 640 px and below. It breaks at top-level relations first, then at binary + and −, never inside braces, parentheses, `\left…\right` or environments. Trigonometry and Product of Vectors fit a 375 px screen with no sideways scrolling. In Matrices, 11 of 156 formulas (full 3×3 determinants and augmented matrices) still scroll inside their own box.

## Task 5: Differentiation (`maths/differentiation/`), 13 entries, text-only

- [ ] Q1–Q13. Name the technique in `tag`: Implicit, Logarithmic, Parametric, Substitution (x = tan θ / sin θ), or Derivative w.r.t. a function.
- [ ] Quiz: `mcq` with 4 candidate derivatives for "find dy/dx" items (Q2, Q3, Q7, Q10, Q13).
- [ ] **Verification test:** check every stated or derived dy/dx against a central finite difference at several points in the valid domain. Implicit cases (Q1, Q4, Q11, Q12) are checked by solving for y numerically.

## Task 6: Straight Lines (`maths/straight-lines/`), 25 entries, 2D

- [ ] Q1–Q8, Q12: circumcentre and orthocentre. The `triangle` scene uses `view: 'xy'`, with perpendicular bisectors or altitudes as toggleable `lines2d` and the centre as a labelled point. Quiz: `mcq` on the point.
- [ ] Q9 image and Q10 foot of perpendicular (general proof + numeric image of (1, −2)).
- [ ] Q11, Q13 (i)–(iv) concurrency, Q14 forms of a line, Q15 (i)–(iii) distance along a line, Q16 (i)–(iii) angle between lines, Q17 (i), (ii) line through an intersection point. Draw the relevant lines and points.
- [ ] **Verification test:** compute every centre, image point, k/p value and distance numerically and compare.

## Task 7: Hub, Offline and Docs

- [ ] `modules.js`: 5 new entries with `category` values Algebra, Vectors, Trigonometry, Calculus and Coordinate Geometry, and the correct `problemCount`.
- [ ] `index.html`: add a `PREVIEWS` SVG for each new `preview` key, so they don't fall back to `cube-ray`.
- [ ] `sw.js`: append the new dirs to `MODULE_DIRS` and bump `CACHE_VERSION` to `v2`.
- [ ] `README.md`: rows in the Live Modules table. `docs/README.md`: Milestone 9 row.
- [ ] Manual check in the browser preview: each module at desktop and 375 px, dark and light themes, KaTeX renders with no raw `\(` left, deep link `#q=n`, progress persists, quiz works.

---

## Order of Work and Commits

1. Commit or stash the current uncommitted changes (`core/quiz.js`, `core/viewer.js`, `maths/lines-and-planes/data.js`, …) so this milestone starts clean.
2. Task 1, the infrastructure everything else depends on. One commit.
3. Tasks 2–6, one module per commit, each with its verification test passing. They are independent of each other once Task 1 lands.
4. Task 7: hub, offline and docs. One commit.

## Risks

- **Authoring volume:** about 105 worked solutions. Most of the effort is maths content, not code. The verification tests are the guard against transcription and algebra slips.
- **Long LaTeX** (3×3 determinants, Gauss–Jordan matrices) on mobile: `.katex-display` must scroll horizontally. Check this on Matrices Q10.
- **PDF typos:** where a statement looks wrong, the verification test will flag it. Note the correction in the intuition box instead of silently changing the question.
