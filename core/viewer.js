import { Scene3DRenderer } from './scene3d.js';
import { checkQuizAnswer } from './quiz.js';
import { renderMathIn } from './math.js';
import { safeGet, safeSet, readIdList } from './storage.js';

/**
 * Initialize a 3D lesson viewer from a module data object.
 * Supports progress persistence, #q=<n> deep-linking, keyboard navigation, and theme sync.
 */
export function initViewer(moduleData) {
  const { id: moduleId, title, subtitle, questions } = moduleData;
  const storageKey = `qcepta_progress_${moduleId}`;
  const reviewKey = `qcepta_review_${moduleId}`;

  // Migrate legacy dcr_completed key if present for direction-cosines
  if (moduleId === 'direction-cosines' && !safeGet(storageKey)) {
    const legacy = safeGet('dcr_completed');
    if (legacy) safeSet(storageKey, legacy);
  }

  let currentIdx = 0;
  let revealedSteps = 1;
  let practiceMode = false;
  let selectedMcq = null;
  let layerState = {};
  let activeOverrides = null;
  let sandboxValues = {};
  const completedSet = new Set(readIdList(storageKey));
  const reviewSet = new Set(readIdList(reviewKey));

  // DOM references
  const brandTitle = document.getElementById('brand-title');
  const brandSub = document.getElementById('brand-sub');
  const navList = document.getElementById('nav-list');
  const qBadge = document.getElementById('q-badge');
  const qText = document.getElementById('q-text');
  const chkComplete = document.getElementById('chk-complete');
  const chkReview = document.getElementById('chk-review');
  const btnPracticeMode = document.getElementById('btn-practice-mode');
  const quizContainer = document.getElementById('quiz-container');
  const stepsContainer = document.getElementById('steps-container');
  const answerBanner = document.getElementById('answer-banner');
  const intuitionBox = document.getElementById('intuition-box');
  const layerToggles = document.getElementById('layer-toggles');
  const visualLegend = document.getElementById('visual-legend');
  const sandboxContainer = document.getElementById('sandbox-container');
  const progressText = document.getElementById('progress-text');
  const progressFill = document.getElementById('progress-fill');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnNextStep = document.getElementById('btn-next-step');
  const btnShowAll = document.getElementById('btn-show-all');
  const btnResetCam = document.getElementById('btn-reset-cam');
  const btnViewIso = document.getElementById('btn-view-iso');
  const btnViewXy = document.getElementById('btn-view-xy');
  const btnViewXz = document.getElementById('btn-view-xz');
  const btnViewYz = document.getElementById('btn-view-yz');
  const btnZoomIn = document.getElementById('btn-zoom-in');
  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnAutoRotate = document.getElementById('btn-auto-rotate');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const themeBtn = document.getElementById('theme-toggle');
  const canvas = document.getElementById('scene3d');

  if (brandTitle && title) brandTitle.textContent = title;
  if (brandSub && subtitle) brandSub.textContent = subtitle;

  const renderer = new Scene3DRenderer(canvas);

  const drawCurrentScene = () => {
    const sceneSpec = activeOverrides?.scene || questions[currentIdx].scene;
    renderer.render(sceneSpec, layerState);
  };
  renderer.onChange(drawCurrentScene);

  // Sync theme with root hub (qcepta-theme)
  const savedTheme = safeGet('qcepta-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  const syncThemeBtn = () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    themeBtn.textContent = isDark ? '☀ Light' : '🌙 Dark';
  };
  syncThemeBtn();

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    safeSet('qcepta-theme', next);
    syncThemeBtn();
    drawCurrentScene();
  });

  function renderSidebar() {
    navList.innerHTML = '';
    questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nav-item ${idx === currentIdx ? 'active' : ''} ${completedSet.has(q.id) ? 'completed' : ''} ${reviewSet.has(q.id) ? 'flagged' : ''}`;
      btn.innerHTML = `
        <span class="nav-num">${q.id}</span>
        <span class="nav-meta">
          <div class="nav-title">${q.shortTitle}</div>
          <div class="nav-tag">${q.tag}</div>
        </span>
        <span class="nav-flag" title="Flagged for review">⚑</span>
        <span class="nav-done">✓</span>
      `;
      btn.addEventListener('click', () => loadQuestion(idx));
      navList.appendChild(btn);
    });

    const activeBtn = navList.querySelector('.nav-item.active');
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }

    progressText.textContent = `${completedSet.size} / ${questions.length}`;
    progressFill.style.width = `${(completedSet.size / questions.length) * 100}%`;
  }

  function renderSteps() {
    const q = questions[currentIdx];
    const steps = activeOverrides?.steps || q.steps;
    const answer = activeOverrides?.answer || q.answer;
    stepsContainer.innerHTML = '';
    steps.forEach((s, idx) => {
      const div = document.createElement('div');
      div.className = `step-box ${idx >= revealedSteps ? 'hidden-step' : ''}`;
      div.innerHTML = `
        <div class="step-title">${s.title}</div>
        <div class="step-body">${s.body}</div>
      `;
      stepsContainer.appendChild(div);
    });

    if (revealedSteps >= steps.length) {
      answerBanner.style.display = 'block';
      answerBanner.innerHTML = `Final Answer: ${answer}`;
      btnNextStep.disabled = true;
    } else {
      answerBanner.style.display = 'none';
      btnNextStep.disabled = false;
    }
    renderMathIn(stepsContainer);
    renderMathIn(answerBanner);
  }

  function renderQuiz(q) {
    if (!quizContainer) return;
    if (!practiceMode || !q.quiz) {
      quizContainer.innerHTML = '';
      return;
    }

    selectedMcq = null;
    const box = document.createElement('div');
    box.className = 'quiz-box';
    const promptText = q.quiz.prompt || 'Enter your answer to test yourself:';

    if (q.quiz.type === 'mcq') {
      box.innerHTML = `
        <div style="font-size:0.86rem; font-weight:600;">${promptText}</div>
        <div class="quiz-options"></div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button id="btn-check-quiz" class="btn btn-primary btn-sm" type="button">Check Answer</button>
          <button id="btn-hint-quiz" class="btn btn-sm" type="button">Hint (+1 Step)</button>
          <span id="quiz-feedback" class="quiz-feedback"></span>
        </div>
      `;
      const optsEl = box.querySelector('.quiz-options');
      q.quiz.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz-option';
        b.textContent = opt;
        b.addEventListener('click', () => {
          selectedMcq = i;
          optsEl.querySelectorAll('.quiz-option').forEach((el) => el.classList.remove('selected'));
          b.classList.add('selected');
        });
        optsEl.appendChild(b);
      });
    } else {
      box.innerHTML = `
        <div style="font-size:0.86rem; font-weight:600;">${promptText}</div>
        <div class="quiz-input-row">
          <input id="quiz-numeric-input" class="quiz-input" type="text" placeholder="${q.quiz.placeholder || 'e.g. 4/3 or 60'}" />
          <button id="btn-check-quiz" class="btn btn-primary btn-sm" type="button">Check Answer</button>
          <button id="btn-hint-quiz" class="btn btn-sm" type="button">Hint (+1 Step)</button>
        </div>
        <div id="quiz-feedback" class="quiz-feedback"></div>
      `;
    }

    const feedbackEl = box.querySelector('#quiz-feedback');
    box.querySelector('#btn-check-quiz').addEventListener('click', () => {
      const val = q.quiz.type === 'mcq' ? selectedMcq : box.querySelector('#quiz-numeric-input').value;
      const ok = checkQuizAnswer(q.quiz, val);
      feedbackEl.className = `quiz-feedback ${ok ? 'ok' : 'err'}`;
      feedbackEl.textContent = ok
        ? 'Correct! Great job.'
        : 'Not quite — try a hint or check your calculation.';
      if (ok) {
        const steps = activeOverrides?.steps || q.steps;
        revealedSteps = steps.length;
        renderSteps();
      }
    });

    box.querySelector('#btn-hint-quiz').addEventListener('click', () => {
      const steps = activeOverrides?.steps || q.steps;
      if (revealedSteps < steps.length) {
        revealedSteps++;
        renderSteps();
      }
    });

    quizContainer.innerHTML = '';
    quizContainer.appendChild(box);
    renderMathIn(quizContainer);
  }

  function applySandboxValues(q) {
    if (!q.sandbox) {
      activeOverrides = null;
      return;
    }
    activeOverrides = q.sandbox.compute({ ...sandboxValues });
    if (activeOverrides?.legend) {
      visualLegend.innerHTML = activeOverrides.legend.map((item) => `
        <span class="legend-item">
          <span class="dot" style="background:${item.color}"></span>
          ${item.label}
        </span>
      `).join('');
      renderMathIn(visualLegend);
    }
    if (activeOverrides?.intuition) {
      intuitionBox.innerHTML = activeOverrides.intuition;
      renderMathIn(intuitionBox);
    }
  }

  function renderSandbox(q) {
    if (!sandboxContainer) return;
    if (!q.sandbox) {
      sandboxContainer.innerHTML = '';
      activeOverrides = null;
      return;
    }

    sandboxValues = Object.fromEntries(q.sandbox.params.map((p) => [p.id, p.default]));
    applySandboxValues(q);

    const bar = document.createElement('div');
    bar.className = 'sandbox-bar';
    bar.innerHTML = `
      <div class="sandbox-header">
        <span>Try Your Own Values</span>
        <button id="btn-reset-sandbox" class="btn btn-sm" type="button">Reset Values</button>
      </div>
      <div class="sandbox-grid"></div>
    `;

    const grid = bar.querySelector('.sandbox-grid');
    q.sandbox.params.forEach((p) => {
      const field = document.createElement('label');
      field.className = 'sandbox-field';
      field.innerHTML = `
        <span class="sandbox-field-top">
          <span>${p.label}</span>
          <span data-val-for="${p.id}">${sandboxValues[p.id]}</span>
        </span>
        <input type="range" min="${p.min}" max="${p.max}" step="${p.step ?? 1}" value="${sandboxValues[p.id]}" data-param="${p.id}" />
      `;
      const input = field.querySelector('input');
      const valSpan = field.querySelector(`[data-val-for="${p.id}"]`);
      input.addEventListener('input', (e) => {
        const nextVal = Number(e.target.value);
        sandboxValues[p.id] = nextVal;
        valSpan.textContent = String(nextVal);
        applySandboxValues(q);
        renderSteps();
        drawCurrentScene();
      });
      grid.appendChild(field);
    });

    bar.querySelector('#btn-reset-sandbox').addEventListener('click', () => {
      renderSandbox(q);
      renderSteps();
      drawCurrentScene();
    });

    sandboxContainer.innerHTML = '';
    sandboxContainer.appendChild(bar);
  }

  function loadQuestion(idx, updateHash = true) {
    if (idx < 0 || idx >= questions.length) return;
    currentIdx = idx;
    const q = questions[idx];
    revealedSteps = practiceMode ? 0 : 1;
    renderer.yaw = 0.65;
    renderer.pitch = 0.42;
    renderer.zoom = 1.0;

    layerState = {};
    (q.toggles || []).forEach((t) => {
      layerState[t.id] = t.default;
    });

    qBadge.textContent = `Question ${q.id} of ${questions.length} • ${q.tag}`;
    qText.textContent = q.question;
    renderMathIn(qText);
    chkComplete.checked = completedSet.has(q.id);
    if (chkReview) chkReview.checked = reviewSet.has(q.id);

    layerToggles.innerHTML = '';
    (q.toggles || []).forEach((t) => {
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:inline-flex; align-items:center; gap:5px; cursor:pointer;';
      lbl.innerHTML = `<input type="checkbox" ${t.default ? 'checked' : ''} style="accent-color:var(--accent);" /> <span>${t.label}</span>`;
      lbl.querySelector('input').addEventListener('change', (e) => {
        layerState[t.id] = e.target.checked;
        drawCurrentScene();
      });
      layerToggles.appendChild(lbl);
    });

    visualLegend.innerHTML = (q.legend || []).map((item) => `
      <span class="legend-item">
        <span class="dot" style="background:${item.color}"></span>
        ${item.label}
      </span>
    `).join('');

    intuitionBox.innerHTML = q.intuition;
    renderMathIn(intuitionBox);
    renderSandbox(q);
    renderQuiz(q);
    renderSteps();
    renderSidebar();
    drawCurrentScene();

    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === questions.length - 1;

    if (updateHash) {
      history.replaceState(null, '', `#q=${q.id}`);
    }
  }

  btnNextStep.addEventListener('click', () => {
    const steps = activeOverrides?.steps || questions[currentIdx].steps;
    if (revealedSteps < steps.length) {
      revealedSteps++;
      renderSteps();
    }
  });

  btnShowAll.addEventListener('click', () => {
    const steps = activeOverrides?.steps || questions[currentIdx].steps;
    revealedSteps = steps.length;
    renderSteps();
  });

  btnPrev.addEventListener('click', () => {
    if (currentIdx > 0) loadQuestion(currentIdx - 1);
  });

  btnNext.addEventListener('click', () => {
    if (currentIdx < questions.length - 1) loadQuestion(currentIdx + 1);
  });

  btnResetCam.addEventListener('click', () => renderer.resetCamera());

  if (btnViewIso) btnViewIso.addEventListener('click', () => { renderer.stopAutoRotate(); renderer.setView(0.65, 0.42); });
  if (btnViewXy) btnViewXy.addEventListener('click', () => { renderer.stopAutoRotate(); renderer.setView(0, 1.45); });
  if (btnViewXz) btnViewXz.addEventListener('click', () => { renderer.stopAutoRotate(); renderer.setView(0, 0); });
  if (btnViewYz) btnViewYz.addEventListener('click', () => { renderer.stopAutoRotate(); renderer.setView(-Math.PI / 2, 0); });
  if (btnZoomIn) btnZoomIn.addEventListener('click', () => renderer.setZoom(renderer.zoom + 0.15));
  if (btnZoomOut) btnZoomOut.addEventListener('click', () => renderer.setZoom(renderer.zoom - 0.15));

  if (btnAutoRotate) {
    renderer.onAutoRotateChange((active) => {
      btnAutoRotate.classList.toggle('active', active);
    });
    btnAutoRotate.addEventListener('click', () => {
      renderer.toggleAutoRotate();
    });
  }

  if (btnCopyLink) {
    btnCopyLink.addEventListener('click', async () => {
      const url = window.location.href;
      const prev = btnCopyLink.textContent;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          btnCopyLink.textContent = 'Copied!';
        } else {
          btnCopyLink.textContent = `#q=${questions[currentIdx].id}`;
        }
      } catch {
        btnCopyLink.textContent = `#q=${questions[currentIdx].id}`;
      }
      setTimeout(() => { btnCopyLink.textContent = prev; }, 1500);
    });
  }

  chkComplete.addEventListener('change', (e) => {
    const id = questions[currentIdx].id;
    if (e.target.checked) completedSet.add(id);
    else completedSet.delete(id);
    safeSet(storageKey, JSON.stringify([...completedSet]));
    renderSidebar();
  });

  if (chkReview) {
    chkReview.addEventListener('change', (e) => {
      const id = questions[currentIdx].id;
      if (e.target.checked) reviewSet.add(id);
      else reviewSet.delete(id);
      safeSet(reviewKey, JSON.stringify([...reviewSet]));
      renderSidebar();
    });
  }

  if (btnPracticeMode) {
    btnPracticeMode.addEventListener('click', () => {
      practiceMode = !practiceMode;
      btnPracticeMode.classList.toggle('active', practiceMode);
      btnPracticeMode.textContent = practiceMode ? 'Exit Practice' : 'Test Yourself';
      const q = questions[currentIdx];
      revealedSteps = practiceMode ? 0 : 1;
      renderQuiz(q);
      renderSteps();
    });
  }

  // Keyboard navigation (skip when typing in inputs)
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (document.activeElement?.isContentEditable) return;
    // Leave browser shortcuts (e.g. Alt+← for Back) alone
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight' && currentIdx < questions.length - 1) {
      loadQuestion(currentIdx + 1);
    } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
      loadQuestion(currentIdx - 1);
    }
  });

  // Deep link support (#q=4)
  const getHashIndex = () => {
    const match = window.location.hash.match(/^#q=(\d+)$/);
    if (!match) return 0;
    const qId = Number(match[1]);
    const found = questions.findIndex((q) => q.id === qId);
    return found >= 0 ? found : 0;
  };

  window.addEventListener('hashchange', () => {
    loadQuestion(getHashIndex(), false);
  });

  loadQuestion(getHashIndex(), false);
}
