/**
 * Shared page shell for lesson modules.
 * Every module page is just <head> + <div id="app" class="app-shell"></div> + a module script;
 * initViewer() calls buildShell() first so the element ids the viewer looks up exist.
 */

import { FILTER_THRESHOLD } from './nav.js';
import { ICONS } from './icons.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

/** HTML for the sidebar and main workspace, with titles and progress taken from moduleData. */
export function shellMarkup(moduleData) {
  const { title = '', subtitle = '', questions = [] } = moduleData;
  return `
    <aside class="sidebar">
      <div class="sidebar-top">
        <a class="brand-home" href="../../" aria-label="qcepta home" title="All qcepta modules">
          <span class="brand-mark">${ICONS.logo}</span>
          <span>qcepta</span>
        </a>
        <button id="btn-collapse-sidebar" class="icon-ctrl sidebar-collapse-btn" type="button" title="Collapse sidebar ([)" aria-label="Collapse sidebar" aria-expanded="true">${ICONS.panelLeft}</button>
      </div>

      <div class="brand">
        <div id="brand-title" class="brand-title">${escapeHtml(title)}</div>
        <div id="brand-sub" class="brand-sub">${escapeHtml(subtitle)}</div>
      </div>

      <button id="nav-toggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">
        <span class="nav-toggle-label">Questions</span>
        <span id="nav-toggle-current" class="nav-toggle-current"></span>
        <span class="nav-toggle-chev">${ICONS.chevronDown}</span>
      </button>

      <div id="nav-panel" class="nav-panel">
        <div class="nav-filter-wrap"${questions.length > FILTER_THRESHOLD ? '' : ' hidden'}>
          <span class="nav-filter-icon">${ICONS.search}</span>
          <input id="nav-filter" class="nav-filter" type="search" placeholder="Filter questions…" aria-label="Filter questions"${questions.length > FILTER_THRESHOLD ? '' : ' hidden'} />
        </div>
        <div id="nav-list" class="nav-list"></div>
        <p id="nav-empty" class="nav-empty" hidden>No questions match this filter.</p>
      </div>

      <div class="progress-box">
        <div class="progress-head">
          <span>Study Progress</span>
          <div class="progress-head-right">
            <span id="progress-text">0 / ${questions.length}</span>
            <button id="theme-toggle" class="icon-ctrl theme-icon-btn" type="button" title="Switch Light/Dark Mode" aria-label="Switch Light/Dark Mode">${ICONS.sun}</button>
          </div>
        </div>
        <div class="progress-bar-bg">
          <div id="progress-fill" class="progress-bar-fill"></div>
        </div>
      </div>
    </aside>

    <main class="main">
      <div id="read-progress" class="read-progress" aria-hidden="true"><div id="read-progress-fill" class="read-progress-fill"></div></div>
      <div class="main-topbar">
        <div class="topbar-left">
          <button id="btn-expand-sidebar" class="icon-ctrl topbar-expand-btn" type="button" title="Show sidebar ([)" aria-label="Show sidebar" aria-expanded="false">${ICONS.panelLeft}</button>
          <a class="crumb-home" href="../../" title="All qcepta modules">
            <span class="brand-mark brand-mark-sm">${ICONS.logo}</span>
            <span>qcepta</span>
          </a>
          <span class="crumb-sep" aria-hidden="true">/</span>
          <span class="crumb-current">${escapeHtml(title)}</span>
        </div>
        <div class="topbar-steps">
          <span id="topbar-step-counter" class="step-counter"></span>
          <button id="btn-top-prev-step" class="btn btn-sm" type="button">← Prev Step</button>
          <button id="btn-top-next-step" class="btn btn-primary btn-sm" type="button">Next Step →</button>
        </div>
      </div>
      <div id="onboarding-tip" class="onboarding-tip" hidden>
        <span><strong>Tip:</strong> Drag or pinch the canvas to inspect, and click <strong>Next Step</strong> to build the visual step by step.</span>
        <button id="btn-dismiss-tip" class="btn btn-sm" type="button" aria-label="Dismiss tip">Got it</button>
      </div>

      <section class="card">
        <div class="q-header">
          <span id="q-badge" class="badge">Question 1</span>
          <div class="q-actions">
            <button id="btn-practice-mode" class="btn btn-sm mode-pill" type="button" title="Switch between Study and Practice mode">Study | Practice</button>
            <button id="btn-formulas" class="btn btn-sm" type="button" title="Open Quick Formula Sheet">∑ Formulas</button>
            <button id="btn-copy-link" class="btn btn-sm" type="button" title="Copy direct link to this question">🔗 Copy</button>
            <label class="check-label check-review">
              <input id="chk-review" type="checkbox" />
              ⚑ Review
            </label>
            <label class="check-label check-complete">
              <input id="chk-complete" type="checkbox" />
              ✓ Understood
            </label>
          </div>
        </div>
        <h1 id="q-text" class="q-text"></h1>
      </section>

      <div class="content-grid">
        <section id="visual-card" class="card visual-card">
          <div class="visual-head">
            <h2 class="card-title">Interactive 3D Visual</h2>
            <div class="visual-head-actions">
              <button id="btn-reset-cam" class="btn btn-sm" type="button">Reset View</button>
              <button id="btn-expand-canvas" class="btn btn-sm" type="button" title="Expand visual to fullscreen">⤢</button>
            </div>
          </div>

          <div id="visual-mode-tabs" class="visual-mode-tabs" role="tablist" aria-label="Visual representation" hidden>
            <button id="tab-concept-visual" class="visual-tab active" type="button" role="tab" aria-selected="true">Concept &amp; Derivation</button>
            <button id="tab-graph-visual" class="visual-tab" type="button" role="tab" aria-selected="false">Graph / Scene</button>
          </div>

          <div id="concept-visual-pane" class="concept-visual-pane" hidden></div>

          <div id="graph-visual-pane">
            <div class="cam-toolbar">
            <div class="cam-group" aria-label="Camera presets">
              <button id="btn-view-iso" class="btn btn-sm" type="button">Iso</button>
              <button id="btn-view-xy" class="btn btn-sm" type="button">XY</button>
              <button id="btn-view-xz" class="btn btn-sm" type="button">XZ</button>
              <button id="btn-view-yz" class="btn btn-sm" type="button">YZ</button>
            </div>
            <div class="cam-group" aria-label="Zoom and rotation">
              <button id="btn-zoom-out" class="btn btn-sm" type="button" title="Zoom out">−</button>
              <button id="btn-zoom-in" class="btn btn-sm" type="button" title="Zoom in">+</button>
              <button id="btn-auto-rotate" class="btn btn-sm" type="button">Auto-Rotate</button>
            </div>
          </div>

          <div id="canvas-wrap" class="canvas-wrap">
            <canvas id="scene3d"></canvas>
          </div>
          <div id="visual-caption" class="visual-caption" hidden></div>

          <div class="canvas-controls">
            <div id="layer-toggles" class="ctrl-group"></div>
            <span>Drag to rotate • Pinch or Ctrl+scroll to zoom • Arrow keys when focused</span>
          </div>

            <div id="visual-legend" class="legend"></div>
            <div id="sandbox-container"></div>
          </div>
        </section>

        <section class="card">
          <div class="sol-header">
            <div class="sol-title-row">
              <h2 class="card-title">Step-by-Step Solution</h2>
              <span id="step-counter" class="step-counter"></span>
            </div>
            <div class="sol-actions">
              <button id="btn-prev-step" class="btn" type="button">← Prev Step</button>
              <button id="btn-next-step" class="btn btn-primary" type="button">Next Step →</button>
              <button id="btn-show-all" class="btn" type="button">Show All</button>
              <button id="btn-reset-steps" class="btn btn-sm" type="button" title="Collapse back to Step 1">Reset</button>
            </div>
          </div>

          <div id="concept-primer" class="concept-primer-wrap" hidden></div>
          <div id="quiz-container"></div>
          <div id="steps-container" class="steps-container"></div>
          <div id="answer-banner" class="answer-banner"></div>
          <div id="intuition-box" class="intuition-box"></div>
        </section>
      </div>

      <div class="footer-nav">
        <button id="btn-prev" class="btn" type="button">← Previous Question</button>
        <button id="btn-next" class="btn btn-primary" type="button">Next Question →</button>
      </div>

      <div class="mobile-action-bar" aria-label="Quick navigation">
        <button id="btn-mob-prev" class="btn btn-sm" type="button">← Q</button>
        <button id="btn-mob-prev-step" class="btn btn-sm" type="button">← Step</button>
        <button id="btn-mob-next-step" class="btn btn-primary btn-sm" type="button">Step →</button>
        <button id="btn-mob-next" class="btn btn-sm" type="button">Q →</button>
      </div>

      <div id="formula-backdrop" class="formula-backdrop" hidden></div>
      <aside id="formula-drawer" class="formula-drawer" aria-label="Quick Formula Sheet" hidden>
        <div class="formula-drawer-head">
          <h2 class="card-title">Quick Formula Sheet</h2>
          <button id="btn-close-formulas" class="btn btn-sm" type="button" aria-label="Close formulas">✕</button>
        </div>
        <div id="formula-body" class="formula-body"></div>
      </aside>
      <button id="btn-scroll-top" class="btn btn-sm scroll-top-btn" type="button" aria-label="Back to top" title="Back to top" hidden>↑ Top</button>
    </main>`;
}

/**
 * Fill the page's #app placeholder with the lesson shell.
 * Pages that still ship their own markup (no #app) are left untouched.
 */
export function buildShell(moduleData, doc = document) {
  const app = doc.getElementById('app');
  if (!app) return null;
  app.classList?.add('app-shell');
  app.innerHTML = shellMarkup(moduleData);
  return app;
}
