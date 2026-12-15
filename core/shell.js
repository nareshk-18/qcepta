/**
 * Shared page shell for lesson modules.
 * Every module page is just <head> + <div id="app" class="app-shell"></div> + a module script;
 * initViewer() calls buildShell() first so the element ids the viewer looks up exist.
 */

import { FILTER_THRESHOLD } from './nav.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

/** HTML for the sidebar and main workspace, with titles and progress taken from moduleData. */
export function shellMarkup(moduleData) {
  const { title = '', subtitle = '', questions = [] } = moduleData;
  return `
    <aside class="sidebar">
      <div class="brand">
        <div>
          <a class="home-link" href="../../">← qcepta</a>
          <div id="brand-title" class="brand-title">${escapeHtml(title)}</div>
          <div id="brand-sub" class="brand-sub">${escapeHtml(subtitle)}</div>
        </div>
        <button id="theme-toggle" class="theme-btn" type="button" title="Switch Light/Dark Mode">☀ Light</button>
      </div>

      <button id="nav-toggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">
        <span class="nav-toggle-label">Questions</span>
        <span id="nav-toggle-current" class="nav-toggle-current"></span>
        <span class="nav-toggle-chev" aria-hidden="true">▾</span>
      </button>

      <div id="nav-panel" class="nav-panel">
        <input id="nav-filter" class="nav-filter" type="search" placeholder="Filter questions…" aria-label="Filter questions"${questions.length > FILTER_THRESHOLD ? '' : ' hidden'} />
        <div id="nav-list" class="nav-list"></div>
        <p id="nav-empty" class="nav-empty" hidden>No questions match this filter.</p>
      </div>

      <div class="progress-box">
        <div class="progress-head">
          <span>Study Progress</span>
          <span id="progress-text">0 / ${questions.length}</span>
        </div>
        <div class="progress-bar-bg">
          <div id="progress-fill" class="progress-bar-fill"></div>
        </div>
      </div>
    </aside>

    <main class="main">
      <section class="card">
        <div class="q-header">
          <span id="q-badge" class="badge">Question 1</span>
          <div class="q-actions">
            <button id="btn-practice-mode" class="btn btn-sm" type="button">Test Yourself</button>
            <button id="btn-copy-link" class="btn btn-sm" type="button" title="Copy direct link to this question">Copy Link</button>
            <label class="check-label check-review">
              <input id="chk-review" type="checkbox" />
              Flag for review
            </label>
            <label class="check-label check-complete">
              <input id="chk-complete" type="checkbox" />
              Mark as understood
            </label>
          </div>
        </div>
        <h1 id="q-text" class="q-text"></h1>
      </section>

      <div class="content-grid">
        <section class="card visual-card">
          <div class="visual-head">
            <h2 class="card-title">Interactive 3D Visual</h2>
            <button id="btn-reset-cam" class="btn btn-sm" type="button">Reset View</button>
          </div>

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

          <div class="canvas-wrap">
            <canvas id="scene3d"></canvas>
          </div>

          <div class="canvas-controls">
            <div id="layer-toggles" class="ctrl-group"></div>
            <span>Drag to rotate • Pinch or Ctrl+scroll to zoom • Arrow keys when focused</span>
          </div>

          <div id="visual-legend" class="legend"></div>
          <div id="sandbox-container"></div>
        </section>

        <section class="card">
          <div class="sol-header">
            <h2 class="card-title">Step-by-Step Solution</h2>
            <div class="sol-actions">
              <button id="btn-next-step" class="btn btn-primary" type="button">Next Step</button>
              <button id="btn-show-all" class="btn" type="button">Show All</button>
            </div>
          </div>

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
