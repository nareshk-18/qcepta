import { Scene3DRenderer } from './scene3d.js';
import { renderConceptVisual, renderConceptPrimer } from './concept.js';
import { ICONS } from './icons.js';
import { checkQuizAnswer, resolveQuiz } from './quiz.js';
import { renderMathIn, tex } from './math.js';
import { resolveStepLayers } from './steps.js';
import { getModuleFormulas } from './formulas.js';
import { safeGet, safeSet, readIdList } from './storage.js';
import { registerOffline } from './offline.js';
import { buildShell } from './shell.js';
import { navGroups, groupIndexOf, matchesFilter } from './nav.js';

/**
 * Initialize a 3D lesson viewer from a module data object.
 * Supports progress persistence, #q=<n> deep-linking, keyboard navigation, and theme sync.
 */
export function initViewer(moduleData) {
  buildShell(moduleData);
  registerOffline();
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
  let showAllSteps = false;
  let practiceMode = false;
  let selectedMcq = null;
  let layerState = {};
  let activeOverrides = null;
  let sandboxValues = {};
  let activeVisualTab = 'concept';
  const validIds = new Set(questions.map((q) => q.id));
  const completedSet = new Set(readIdList(storageKey).filter((id) => validIds.has(id)));
  const reviewSet = new Set(readIdList(reviewKey).filter((id) => validIds.has(id)));
  const prefersReducedMotion = () =>
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // DOM references
  const brandTitle = document.getElementById('brand-title');
  const brandSub = document.getElementById('brand-sub');
  const navList = document.getElementById('nav-list');
  const navFilter = document.getElementById('nav-filter');
  const navEmpty = document.getElementById('nav-empty');
  const navToggle = document.getElementById('nav-toggle');
  const navToggleCurrent = document.getElementById('nav-toggle-current');
  const sidebar = navList.closest('.sidebar');
  const appShell = sidebar?.closest('.app-shell');
  const btnCollapseSidebar = document.getElementById('btn-collapse-sidebar');
  const btnExpandSidebar = document.getElementById('btn-expand-sidebar');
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
  const btnPrevStep = document.getElementById('btn-prev-step');
  const btnNextStep = document.getElementById('btn-next-step');
  const btnTopPrevStep = document.getElementById('btn-top-prev-step');
  const btnTopNextStep = document.getElementById('btn-top-next-step');
  const topbarStepCounter = document.getElementById('topbar-step-counter');
  const btnShowAll = document.getElementById('btn-show-all');
  const btnResetSteps = document.getElementById('btn-reset-steps');
  const btnScrollTop = document.getElementById('btn-scroll-top');
  const readProgressFill = document.getElementById('read-progress-fill');
  const mainTopbar = document.querySelector('.main-topbar');
  const stepCounter = document.getElementById('step-counter');
  const visualCaption = document.getElementById('visual-caption');
  const canvasWrap = document.getElementById('canvas-wrap');
  const onboardingTip = document.getElementById('onboarding-tip');
  const btnDismissTip = document.getElementById('btn-dismiss-tip');
  const btnMobPrev = document.getElementById('btn-mob-prev');
  const btnMobPrevStep = document.getElementById('btn-mob-prev-step');
  const btnMobNextStep = document.getElementById('btn-mob-next-step');
  const btnMobNext = document.getElementById('btn-mob-next');
  const btnFormulas = document.getElementById('btn-formulas');
  const formulaDrawer = document.getElementById('formula-drawer');
  const formulaBackdrop = document.getElementById('formula-backdrop');
  const formulaBody = document.getElementById('formula-body');
  const btnCloseFormulas = document.getElementById('btn-close-formulas');
  const visualCard = document.getElementById('visual-card');
  const visualModeTabs = document.getElementById('visual-mode-tabs');
  const tabConceptVisual = document.getElementById('tab-concept-visual');
  const tabGraphVisual = document.getElementById('tab-graph-visual');
  const conceptVisualPane = document.getElementById('concept-visual-pane');
  const graphVisualPane = document.getElementById('graph-visual-pane');
  const conceptPrimer = document.getElementById('concept-primer');
  const btnExpandCanvas = document.getElementById('btn-expand-canvas');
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
  const contentGrid = document.querySelector('.content-grid');
  const visualHeading = document.querySelector('.visual-card h2');
  const canvasHint = document.querySelector('.canvas-controls > span');
  const rotateOnlyButtons = [btnViewIso, btnViewXy, btnViewXz, btnViewYz, btnAutoRotate].filter(Boolean);

  if (brandTitle && title) brandTitle.textContent = title;
  if (brandSub && subtitle) brandSub.textContent = subtitle;

  const renderer = new Scene3DRenderer(canvas);
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('tabindex', '0');

  // Map the dark-theme hex colours used in module data to theme-aware CSS variables
  const LEGEND_VARS = {
    '#38bdf8': 'var(--blue)',
    '#34d399': 'var(--green)',
    '#fbbf24': 'var(--amber)',
    '#fb7185': 'var(--rose)',
    '#a78bfa': 'var(--purple)'
  };
  const legendColor = (c) => LEGEND_VARS[String(c).toLowerCase()] || c;

  function renderLegend(items) {
    visualLegend.innerHTML = (items || []).map((item) => `
      <span class="legend-item">
        <span class="dot" style="background:${legendColor(item.color)}"></span>
        ${item.label}
      </span>
    `).join('');
    renderMathIn(visualLegend);
  }

  function updateCanvasLabel(q) {
    if (!q.scene) {
      canvas.removeAttribute('aria-label');
      return;
    }
    const is2D = q.scene.view === 'xy';
    const items = activeOverrides?.legend || q.legend || [];
    const parts = items.map((i) => i.label.replace(/<[^>]*>/g, '')).join('; ');
    canvas.setAttribute(
      'aria-label',
      `${is2D ? '2D' : '3D'} diagram for question ${q.id}, ${q.shortTitle}${parts ? `. Shows: ${parts}` : ''}. ` +
      (is2D
        ? 'Use plus and minus to zoom, 0 to reset the view.'
        : 'Use arrow keys to rotate, plus and minus to zoom, 0 to reset the view.')
    );
  }

  function setVisualTab(tab) {
    activeVisualTab = tab;
    const isConcept = tab === 'concept';
    if (tabConceptVisual) {
      tabConceptVisual.classList.toggle('active', isConcept);
      tabConceptVisual.setAttribute('aria-selected', String(isConcept));
    }
    if (tabGraphVisual) {
      tabGraphVisual.classList.toggle('active', !isConcept);
      tabGraphVisual.setAttribute('aria-selected', String(!isConcept));
    }
    if (conceptVisualPane) conceptVisualPane.hidden = !isConcept;
    if (graphVisualPane) graphVisualPane.hidden = isConcept;
    if (btnResetCam) btnResetCam.hidden = isConcept;
    if (!isConcept) drawCurrentScene();
  }

  if (tabConceptVisual) tabConceptVisual.addEventListener('click', () => setVisualTab('concept'));
  if (tabGraphVisual) tabGraphVisual.addEventListener('click', () => setVisualTab('graph'));

  /** Show or hide the visual card, and lock the camera for 2D scenes. */
  function applyVisualMode(q) {
    const hasScene = Boolean(q.scene);
    const hasConceptVisual = Boolean(q.conceptVisual);
    const hasAnyVisual = hasScene || hasConceptVisual;
    if (contentGrid) contentGrid.classList.toggle('no-visual', !hasAnyVisual);
    canvas.tabIndex = hasScene ? 0 : -1;
    const lock = hasScene && q.scene.view === 'xy' ? 'xy' : null;
    renderer.setViewLock(lock);
    rotateOnlyButtons.forEach((b) => { b.hidden = Boolean(lock); });

    if (visualModeTabs) visualModeTabs.hidden = !(hasScene && hasConceptVisual);

    if (hasConceptVisual) {
      renderConceptVisual(conceptVisualPane, q.conceptVisual);
    } else if (conceptVisualPane) {
      conceptVisualPane.innerHTML = '';
    }

    if (hasConceptVisual && hasScene) {
      if (visualHeading) visualHeading.textContent = 'Concept & Graph Visuals';
      setVisualTab('concept');
    } else if (hasConceptVisual) {
      if (visualHeading) visualHeading.textContent = 'Concept & Derivation Visual';
      setVisualTab('concept');
    } else {
      if (visualHeading) visualHeading.textContent = lock ? 'Interactive 2D Visual' : 'Interactive 3D Visual';
      setVisualTab('graph');
    }

    if (canvasHint) {
      canvasHint.textContent = lock
        ? 'Pinch or Ctrl+scroll to zoom • +/− keys when focused'
        : 'Drag to rotate • Pinch or Ctrl+scroll to zoom • Arrow keys when focused';
    }
  }

  function renderQuestionText(q) {
    qText.textContent = activeOverrides?.question || q.question;
    renderMathIn(qText);
  }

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
    themeBtn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
    themeBtn.title = label;
    themeBtn.setAttribute('aria-label', label);
  };
  syncThemeBtn();

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    safeSet('qcepta-theme', next);
    syncThemeBtn();
    drawCurrentScene();
  });

  // Sidebar: questions grouped by `section` into collapsible groups, with a filter box for
  // long modules. On narrow screens the whole list folds behind the "Questions" toggle.
  const groups = navGroups(questions);
  const sectioned = groups.length > 1 || groups[0]?.title !== null;
  const openGroups = new Set();
  let lastActiveGroup = -1;
  let autoOpenedGroup = null;

  function setNavOpen(open) {
    sidebar?.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', () => setNavOpen(!sidebar?.classList.contains('nav-open')));

  const setSidebarCollapsed = (collapsed, persist = true) => {
    if (!appShell) return;
    appShell.classList.toggle('sidebar-collapsed', collapsed);
    if (btnCollapseSidebar) btnCollapseSidebar.setAttribute('aria-expanded', String(!collapsed));
    if (btnExpandSidebar) btnExpandSidebar.setAttribute('aria-expanded', String(!collapsed));
    if (persist) safeSet('qcepta_sidebar_collapsed', collapsed ? '1' : '0');
    setTimeout(() => drawCurrentScene(), 220);
  };
  if (safeGet('qcepta_sidebar_collapsed') === '1') {
    setSidebarCollapsed(true, false);
  }
  if (btnCollapseSidebar) btnCollapseSidebar.addEventListener('click', () => setSidebarCollapsed(true));
  if (btnExpandSidebar) btnExpandSidebar.addEventListener('click', () => setSidebarCollapsed(false));

  navFilter.addEventListener('input', () => renderSidebar(false));
  navFilter.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navFilter.value) {
      e.preventDefault();
      navFilter.value = '';
      renderSidebar(false);
    }
  });

  function navButton(q, idx) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `nav-item ${idx === currentIdx ? 'active' : ''} ${completedSet.has(q.id) ? 'completed' : ''} ${reviewSet.has(q.id) ? 'flagged' : ''}`;
    btn.innerHTML = `
      <span class="nav-num">${q.id}</span>
      <span class="nav-meta">
        <span class="nav-title">${q.shortTitle}</span>
        <span class="nav-tag">${q.ref ? `${q.ref} • ` : ''}${q.tag}</span>
      </span>
      <span class="nav-flag" title="Flagged for review">${ICONS.flag}</span>
      <span class="nav-done">${ICONS.check}</span>
    `;
    btn.addEventListener('click', () => {
      loadQuestion(idx);
      setNavOpen(false);
    });
    return btn;
  }

  function renderSidebar(scrollToActive = true) {
    const filter = navFilter.value.trim();
    const filtering = filter.length > 0;
    // Open the active question's group when the active question moves to a new group
    const activeGroup = groupIndexOf(groups, currentIdx);
    if (activeGroup !== lastActiveGroup) {
      // Fold the group we opened automatically for the previous question; groups the
      // reader opened by hand stay open.
      if (autoOpenedGroup !== null) openGroups.delete(autoOpenedGroup);
      autoOpenedGroup = openGroups.has(activeGroup) ? null : activeGroup;
      openGroups.add(activeGroup);
      lastActiveGroup = activeGroup;
    }

    navList.innerHTML = '';
    let shown = 0;
    for (const g of groups) {
      const items = g.items.filter(({ q }) => matchesFilter(q, filter));
      shown += items.length;
      if (!sectioned) {
        items.forEach(({ q, idx }) => navList.appendChild(navButton(q, idx)));
        continue;
      }
      if (!items.length) continue;
      const open = filtering || openGroups.has(g.key);
      const wrap = document.createElement('div');
      wrap.className = `nav-group${open ? '' : ' collapsed'}${g.key === activeGroup ? ' has-active' : ''}`;
      const head = document.createElement('button');
      head.type = 'button';
      head.className = 'nav-group-head';
      head.setAttribute('aria-expanded', String(open));
      const done = g.items.filter(({ q }) => completedSet.has(q.id)).length;
      head.innerHTML = `
        <span class="nav-group-title"></span>
        <span class="nav-group-count" title="Marked as understood">${done}/${g.items.length}</span>
        <span class="nav-group-chev">${ICONS.chevronDown}</span>
      `;
      head.querySelector('.nav-group-title').textContent = g.title ?? 'Questions';
      const body = document.createElement('div');
      body.className = 'nav-group-items';
      items.forEach(({ q, idx }) => body.appendChild(navButton(q, idx)));
      head.addEventListener('click', () => {
        if (navFilter.value.trim()) return; // all groups stay open while filtering
        const nowOpen = wrap.classList.toggle('collapsed') === false;
        head.setAttribute('aria-expanded', String(nowOpen));
        if (nowOpen) openGroups.add(g.key);
        else openGroups.delete(g.key);
        if (g.key === autoOpenedGroup) autoOpenedGroup = null; // the reader has taken charge of it
      });
      wrap.append(head, body);
      navList.appendChild(wrap);
    }
    navEmpty.hidden = shown > 0;

    const cur = questions[currentIdx];
    navToggleCurrent.textContent = cur ? `${currentIdx + 1} of ${questions.length} • ${cur.shortTitle}` : '';

    const activeBtn = navList.querySelector('.nav-item.active');
    if (scrollToActive && activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' });
    }

    progressText.textContent = `${completedSet.size} / ${questions.length}`;
    progressFill.style.width = `${(completedSet.size / questions.length) * 100}%`;
  }

  // Quick Formula Sheet drawer
  const openFormulas = () => {
    if (!formulaDrawer || !formulaBackdrop) return;
    if (formulaBody && !formulaBody.dataset.loaded) {
      const groups = moduleData.formulas || getModuleFormulas(moduleId);
      formulaBody.innerHTML = groups.map((g) => `
        <div class="formula-group">
          <div class="formula-group-title">${g.title}</div>
          ${g.items.map((it) => `
            <div class="formula-item">
              <div class="formula-label">${it.label}</div>
              <div>${tex(it.tex, true)}</div>
            </div>
          `).join('')}
        </div>
      `).join('');
      renderMathIn(formulaBody);
      formulaBody.dataset.loaded = '1';
    }
    formulaDrawer.hidden = false;
    formulaBackdrop.hidden = false;
  };
  const closeFormulas = () => {
    if (formulaDrawer) formulaDrawer.hidden = true;
    if (formulaBackdrop) formulaBackdrop.hidden = true;
  };
  if (btnFormulas) btnFormulas.addEventListener('click', openFormulas);
  if (btnCloseFormulas) btnCloseFormulas.addEventListener('click', closeFormulas);
  if (formulaBackdrop) formulaBackdrop.addEventListener('click', closeFormulas);

  // Canvas Fullscreen expand
  const setExpanded = (next) => {
    if (!visualCard || !btnExpandCanvas) return;
    visualCard.classList.toggle('expanded', next);
    btnExpandCanvas.textContent = next ? '✕' : '⤢';
    btnExpandCanvas.title = next ? 'Exit fullscreen' : 'Expand visual to fullscreen';
    drawCurrentScene();
  };
  if (btnExpandCanvas && visualCard) {
    btnExpandCanvas.addEventListener('click', () => {
      setExpanded(!visualCard.classList.contains('expanded'));
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeFormulas();
    if (visualCard?.classList.contains('expanded')) setExpanded(false);
  });

  // First-visit onboarding tip
  if (onboardingTip && !safeGet('qcepta_tip_dismissed')) {
    onboardingTip.hidden = false;
  }
  if (btnDismissTip && onboardingTip) {
    btnDismissTip.addEventListener('click', () => {
      onboardingTip.hidden = true;
      safeSet('qcepta_tip_dismissed', '1');
    });
  }

  function pulseCanvas(captionText) {
    if (visualCaption) {
      if (captionText) {
        visualCaption.textContent = captionText;
        visualCaption.hidden = false;
      } else {
        visualCaption.hidden = true;
      }
    }
    if (canvasWrap && captionText) {
      canvasWrap.classList.remove('pulse');
      void canvasWrap.offsetWidth;
      canvasWrap.classList.add('pulse');
    }
  }

  function syncStepLayers(q, announce = false) {
    const steps = activeOverrides?.steps || q.steps;
    const hasStepLayers = steps.some((s) => s.layers);
    if (!hasStepLayers) {
      if (visualCaption) visualCaption.hidden = true;
      return;
    }
    const prev = { ...layerState };
    layerState = resolveStepLayers({ ...q, steps }, revealedSteps, layerState);
    if (layerToggles) {
      layerToggles.querySelectorAll('input[type="checkbox"][data-toggle-id]').forEach((cb) => {
        const id = cb.getAttribute('data-toggle-id');
        if (id && id in layerState) cb.checked = Boolean(layerState[id]);
      });
    }
    const changed = Object.keys(layerState).some((k) => layerState[k] !== prev[k]);
    if (announce && changed && revealedSteps > 0) {
      const activeStep = steps[Math.min(revealedSteps, steps.length) - 1];
      pulseCanvas(`Visual updated: ${activeStep.title}`);
    } else if (!announce && visualCaption) {
      visualCaption.hidden = true;
    }
    drawCurrentScene();
  }

  function renderSteps(scrollToNew = false) {
    const q = questions[currentIdx];
    const steps = activeOverrides?.steps || q.steps;
    const answer = activeOverrides?.answer || q.answer;
    stepsContainer.innerHTML = '';
    let prevGroup = null;
    let activeEl = null;
    steps.forEach((s, idx) => {
      const hidden = showAllSteps ? false : idx !== revealedSteps - 1;
      const isActive = !hidden && !showAllSteps;
      if (s.group && (showAllSteps ? s.group !== prevGroup : !hidden)) {
        const heading = document.createElement('div');
        heading.className = 'step-group';
        heading.textContent = s.group;
        stepsContainer.appendChild(heading);
      }
      prevGroup = s.group || null;
      const div = document.createElement('div');
      div.className = `step-box ${hidden ? 'hidden-step' : ''} ${isActive ? 'active-step' : ''}`;
      const legendColors = (activeOverrides?.legend || q.legend || []).map((l) => legendColor(l.color));
      const dotColor = s.dot || (s.layers && Object.values(s.layers).some(Boolean)
        ? (legendColors[idx % legendColors.length] || 'var(--accent)')
        : null);
      const dotHtml = dotColor ? `<span class="step-dot" style="background:${dotColor}"></span>` : '';
      div.innerHTML = `
        <div class="step-title">${dotHtml}${s.title}</div>
        ${s.why ? `<div class="step-why"><strong>Why:</strong> ${s.why}</div>` : ''}
        <div class="step-body">${s.body}</div>
      `;
      if (isActive) activeEl = div;
      stepsContainer.appendChild(div);
    });

    const stepText = showAllSteps
      ? `All ${steps.length} Steps`
      : `Step ${Math.min(revealedSteps, steps.length)} / ${steps.length}`;
    if (stepCounter) stepCounter.textContent = stepText;
    if (topbarStepCounter) topbarStepCounter.textContent = stepText;
    if (btnShowAll) {
      btnShowAll.textContent = showAllSteps ? 'Focus One' : 'Show All';
      btnShowAll.classList.toggle('active', showAllSteps);
    }
    const minStep = practiceMode ? 0 : 1;
    const atStart = showAllSteps || revealedSteps <= minStep;
    if (btnPrevStep) btnPrevStep.disabled = atStart;
    if (btnTopPrevStep) btnTopPrevStep.disabled = atStart;
    if (btnMobPrevStep) btnMobPrevStep.disabled = atStart;
    if (btnResetSteps) {
      btnResetSteps.disabled = !showAllSteps && revealedSteps <= 1;
    }

    const atEnd = showAllSteps || revealedSteps >= steps.length;
    if (atEnd) {
      answerBanner.style.display = 'block';
      answerBanner.innerHTML = `Final Answer: ${answer}`;
    } else {
      answerBanner.style.display = 'none';
    }
    btnNextStep.disabled = atEnd;
    if (btnTopNextStep) btnTopNextStep.disabled = atEnd;
    if (btnMobNextStep) btnMobNextStep.disabled = atEnd;
    renderMathIn(stepsContainer);
    renderMathIn(answerBanner);
    if (scrollToNew && activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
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
    const quiz = resolveQuiz(q.quiz, activeOverrides);
    if (!quiz) {
      box.innerHTML = '<div class="quiz-feedback">These values change the problem, so this quiz no longer applies. Press <strong>Reset Values</strong> to test yourself.</div>';
      quizContainer.innerHTML = '';
      quizContainer.appendChild(box);
      return;
    }
    const promptText = quiz.prompt || 'Enter your answer to test yourself:';

    if (quiz.type === 'mcq') {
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
      quiz.options.forEach((opt, i) => {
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
          <input id="quiz-numeric-input" class="quiz-input" type="text" placeholder="${quiz.placeholder || 'e.g. 4/3 or 60'}" />
          <button id="btn-check-quiz" class="btn btn-primary btn-sm" type="button">Check Answer</button>
          <button id="btn-hint-quiz" class="btn btn-sm" type="button">Hint (+1 Step)</button>
        </div>
        <div id="quiz-feedback" class="quiz-feedback"></div>
      `;
    }

    const feedbackEl = box.querySelector('#quiz-feedback');
    box.querySelector('#btn-check-quiz').addEventListener('click', () => {
      const val = quiz.type === 'mcq' ? selectedMcq : box.querySelector('#quiz-numeric-input').value;
      const ok = checkQuizAnswer(quiz, val);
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
    renderLegend(activeOverrides?.legend || q.legend);
    renderQuestionText(q);
    updateCanvasLabel(q);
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
        renderQuiz(q);
        renderSteps();
        drawCurrentScene();
      });
      grid.appendChild(field);
    });

    bar.querySelector('#btn-reset-sandbox').addEventListener('click', () => {
      renderSandbox(q);
      renderQuiz(q);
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
    activeOverrides = null;
    showAllSteps = false;
    revealedSteps = practiceMode ? 0 : 1;
    applyVisualMode(q);
    if (!renderer.viewLock) {
      renderer.yaw = 0.65;
      renderer.pitch = 0.42;
    }
    renderer.zoom = 1.0;

    layerState = {};
    (q.toggles || []).forEach((t) => {
      layerState[t.id] = t.default;
    });

    qBadge.textContent = `Question ${q.id} of ${questions.length}${q.ref ? ` • ${q.ref}` : ''} • ${q.tag}`;
    renderQuestionText(q);
    chkComplete.checked = completedSet.has(q.id);
    if (chkReview) chkReview.checked = reviewSet.has(q.id);

    layerToggles.innerHTML = '';
    (q.toggles || []).forEach((t) => {
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:inline-flex; align-items:center; gap:5px; cursor:pointer;';
      lbl.innerHTML = `<input type="checkbox" data-toggle-id="${t.id}" ${t.default ? 'checked' : ''} style="accent-color:var(--accent);" /> <span>${t.label}</span>`;
      lbl.querySelector('input').addEventListener('change', (e) => {
        layerState[t.id] = e.target.checked;
        drawCurrentScene();
      });
      layerToggles.appendChild(lbl);
    });

    renderLegend(q.legend);
    renderConceptPrimer(conceptPrimer, q.concept || null);

    intuitionBox.innerHTML = q.intuition;
    renderMathIn(intuitionBox);
    renderSandbox(q);
    updateCanvasLabel(q);
    renderQuiz(q);
    renderSteps();
    renderSidebar();
    syncStepLayers(q);
    drawCurrentScene();

    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === questions.length - 1;
    if (btnMobPrev) btnMobPrev.disabled = idx === 0;
    if (btnMobNext) btnMobNext.disabled = idx === questions.length - 1;

    safeSet('qcepta_last_visited', JSON.stringify({
      moduleId,
      questionId: q.id,
      shortTitle: q.shortTitle
    }));

    if (updateHash) {
      history.replaceState(null, '', `#q=${q.id}`);
      if (window.scrollY > 40) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }
  }

  const prevStep = () => {
    const minStep = practiceMode ? 0 : 1;
    if (revealedSteps > minStep) {
      showAllSteps = false;
      revealedSteps--;
      syncStepLayers(questions[currentIdx], true);
      renderSteps(false);
    }
  };

  const advanceStep = () => {
    const steps = activeOverrides?.steps || questions[currentIdx].steps;
    if (revealedSteps < steps.length) {
      showAllSteps = false;
      revealedSteps++;
      syncStepLayers(questions[currentIdx], true);
      renderSteps(false);
    }
  };

  if (btnPrevStep) btnPrevStep.addEventListener('click', prevStep);
  if (btnTopPrevStep) btnTopPrevStep.addEventListener('click', prevStep);
  if (btnMobPrevStep) btnMobPrevStep.addEventListener('click', prevStep);
  btnNextStep.addEventListener('click', advanceStep);
  if (btnTopNextStep) btnTopNextStep.addEventListener('click', advanceStep);
  if (btnMobNextStep) btnMobNextStep.addEventListener('click', advanceStep);

  // Scroll awareness: reading progress bar, sticky topbar elevation, and Back to Top
  const syncScrollUI = () => {
    const y = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (readProgressFill) {
      const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
      readProgressFill.style.width = `${pct.toFixed(1)}%`;
    }
    if (mainTopbar) mainTopbar.classList.toggle('scrolled', y > 12);
    if (btnScrollTop) btnScrollTop.hidden = y < 320;
  };
  window.addEventListener('scroll', syncScrollUI, { passive: true });
  if (btnScrollTop) {
    btnScrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }
  syncScrollUI();

  btnShowAll.addEventListener('click', () => {
    const steps = activeOverrides?.steps || questions[currentIdx].steps;
    showAllSteps = !showAllSteps;
    if (showAllSteps) {
      revealedSteps = steps.length;
      syncStepLayers(questions[currentIdx], true);
    } else {
      revealedSteps = practiceMode ? 0 : 1;
      syncStepLayers(questions[currentIdx], false);
    }
    renderSteps();
  });

  if (btnResetSteps) {
    btnResetSteps.addEventListener('click', () => {
      showAllSteps = false;
      revealedSteps = 1;
      syncStepLayers(questions[currentIdx], false);
      renderSteps();
    });
  }

  btnPrev.addEventListener('click', () => {
    if (currentIdx > 0) loadQuestion(currentIdx - 1);
  });
  if (btnMobPrev) btnMobPrev.addEventListener('click', () => { if (currentIdx > 0) loadQuestion(currentIdx - 1); });

  btnNext.addEventListener('click', () => {
    if (currentIdx < questions.length - 1) loadQuestion(currentIdx + 1);
  });
  if (btnMobNext) btnMobNext.addEventListener('click', () => { if (currentIdx < questions.length - 1) loadQuestion(currentIdx + 1); });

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
      btnPracticeMode.textContent = practiceMode ? 'Exit Practice' : 'Study | Practice';
      const q = questions[currentIdx];
      revealedSteps = practiceMode ? 0 : 1;
      renderQuiz(q);
      renderSteps();
    });
  }

  // Keyboard camera control while the canvas has focus
  canvas.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const stepAngle = 0.15;
    const handled = {
      ArrowLeft: () => renderer.setView(renderer.yaw - stepAngle, renderer.pitch),
      ArrowRight: () => renderer.setView(renderer.yaw + stepAngle, renderer.pitch),
      ArrowUp: () => renderer.setView(renderer.yaw, renderer.pitch - stepAngle),
      ArrowDown: () => renderer.setView(renderer.yaw, renderer.pitch + stepAngle),
      '+': () => renderer.setZoom(renderer.zoom + 0.15),
      '=': () => renderer.setZoom(renderer.zoom + 0.15),
      '-': () => renderer.setZoom(renderer.zoom - 0.15),
      '0': () => renderer.resetCamera()
    }[e.key];
    if (!handled) return;
    e.preventDefault();
    renderer.stopAutoRotate();
    handled();
  });

  // Keyboard navigation (skip when typing in inputs)
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (document.activeElement?.isContentEditable) return;
    if (document.activeElement === canvas) return; // canvas has its own camera keys
    // Leave browser shortcuts (e.g. Alt+← for Back) alone
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight' && currentIdx < questions.length - 1) {
      loadQuestion(currentIdx + 1);
    } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
      loadQuestion(currentIdx - 1);
    } else if (e.key === '[' && appShell) {
      setSidebarCollapsed(!appShell.classList.contains('sidebar-collapsed'));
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
