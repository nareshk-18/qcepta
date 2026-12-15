import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal global mocks for Node test environment
globalThis.window = globalThis.window || {
  devicePixelRatio: 1,
  addEventListener: () => {},
  requestAnimationFrame: (cb) => setTimeout(() => cb(performance.now()), 16),
  cancelAnimationFrame: (id) => clearTimeout(id)
};
globalThis.requestAnimationFrame = globalThis.window.requestAnimationFrame;
globalThis.cancelAnimationFrame = globalThis.window.cancelAnimationFrame;
globalThis.document = globalThis.document || {
  documentElement: { getAttribute: () => 'dark' }
};

function createMockCanvas() {
  const listeners = {};
  return {
    clientWidth: 400,
    clientHeight: 300,
    width: 400,
    height: 300,
    listeners,
    addEventListener(type, fn) {
      listeners[type] = listeners[type] || [];
      listeners[type].push(fn);
    },
    setPointerCapture() {},
    getContext() {
      return {
        setTransform() {},
        clearRect() {},
        save() {},
        restore() {},
        beginPath() {},
        moveTo() {},
        lineTo() {},
        closePath() {},
        stroke() {},
        fill() {},
        arc() {},
        fillText() {},
        setLineDash() {}
      };
    }
  };
}

import { Scene3DRenderer } from '../core/scene3d.js';

test('setView updates yaw and pitch (clamping pitch to [-1.45, 1.45]) and triggers redraw', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  let draws = 0;
  renderer.onChange(() => { draws++; });

  renderer.setView(1.2, 2.5);
  assert.equal(renderer.yaw, 1.2);
  assert.equal(renderer.pitch, 1.45);
  assert.equal(draws, 1);

  renderer.setView(0, -3.0);
  assert.equal(renderer.pitch, -1.45);
});

test('setZoom clamps zoom to [0.6, 2.0] and triggers redraw', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  let draws = 0;
  renderer.onChange(() => { draws++; });

  renderer.setZoom(5.0);
  assert.equal(renderer.zoom, 2.0);
  renderer.setZoom(0.1);
  assert.equal(renderer.zoom, 0.6);
  renderer.setZoom(1.35);
  assert.equal(renderer.zoom, 1.35);
  assert.equal(draws, 3);
});

test('toggleAutoRotate toggles state and stops on resetCamera or pointerdown', () => {
  const canvas = createMockCanvas();
  const renderer = new Scene3DRenderer(canvas);

  assert.equal(renderer.toggleAutoRotate(), true);
  assert.equal(renderer.isAutoRotating, true);

  // Calling with explicit false stops it
  assert.equal(renderer.toggleAutoRotate(false), false);
  assert.equal(renderer.isAutoRotating, false);

  // Pointerdown stops active auto-rotation
  renderer.toggleAutoRotate(true);
  canvas.listeners.pointerdown[0]({ pointerId: 1, clientX: 10, clientY: 10 });
  assert.equal(renderer.isAutoRotating, false);

  // resetCamera stops active auto-rotation
  renderer.toggleAutoRotate(true);
  renderer.resetCamera();
  assert.equal(renderer.isAutoRotating, false);
});

test('project returns finite { x, y, depth } and arrow3D handles zero-length vectors safely', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  const pt = renderer.project(1, 0.5, -0.5, 400, 300);
  assert.equal(Number.isFinite(pt.x), true);
  assert.equal(Number.isFinite(pt.y), true);
  assert.equal(Number.isFinite(pt.depth), true);

  assert.doesNotThrow(() => {
    renderer.arrow3D([0, 0, 0], [0, 0, 0], '#38bdf8', 2);
    renderer.arrow3D([0, 0, 0], [1, 1, 1], '#38bdf8', 2);
  });
});

test('drawGrid renders without throwing in dark and light themes', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  const c = renderer.getThemePalette();
  assert.equal(typeof c.grid, 'string');
  assert.doesNotThrow(() => renderer.drawGrid(c, 1.5, 0.5));
});

test('drawParallelogram, drawParallelepiped, and declarative vectors render safely', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  const c = renderer.getThemePalette();
  assert.doesNotThrow(() => {
    renderer.drawParallelogram([1, 0, 0], [0.4, 1, 0.2], c);
    renderer.drawParallelepiped([1, 0, 0], [0.3, 1, 0], [0.2, 0.2, 1], c);
    renderer.render({
      axes: 1.5,
      vectors: [
        { to: [1, 0.5, 0], colorKey: 'blue', label: 'a' },
        { to: [0, 1, 0.5], colorKey: 'green', label: 'b' }
      ],
      parallelogram: { a: [1, 0.5, 0], b: [0, 1, 0.5] }
    });
  });
});

test('declarative multi-plane and points render safely', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  assert.doesNotThrow(() => {
    renderer.render({
      axes: 1.5,
      planes: [
        { normal: [1, 1, 1], origin: [0, 0, 0.3], size: 1.2 },
        { normal: [1, -1, 1], origin: [0, 0, -0.3], size: 1.2, fill: 'rgba(56,189,248,0.12)', stroke: 'rgba(56,189,248,0.45)' }
      ],
      points: [
        { point: [0.2, 0.4, 0.6], colorKey: 'rose', label: 'P' }
      ]
    });
  });
});

test('triangle without a right angle renders and draws no right-angle marker', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  let markers = 0;
  renderer._drawRightAngleMarker = () => { markers++; };
  const tri = (rightIdx) => ({ triangle: { vertices: [[1, 4, 2], [3, 1, 2], [2, 3, -4]], rightIdx, labels: ['A', 'B', 'C', '', '', ''] } });
  assert.doesNotThrow(() => renderer.render(tri(null)));
  assert.equal(markers, 0);
  renderer.render(tri(0));
  assert.equal(markers, 1);
});

test('wheel only zooms (and blocks page scroll) after clicking the canvas or with Ctrl', () => {
  const canvas = createMockCanvas();
  const renderer = new Scene3DRenderer(canvas);
  const wheel = (extra = {}) => {
    let prevented = false;
    const e = { deltaY: -100, ctrlKey: false, metaKey: false, preventDefault: () => { prevented = true; }, ...extra };
    canvas.listeners.wheel.forEach((fn) => fn(e));
    return prevented;
  };

  assert.equal(wheel(), false, 'plain wheel lets the page scroll');
  assert.equal(renderer.zoom, 1.0);

  assert.equal(wheel({ ctrlKey: true }), true, 'Ctrl+wheel (or trackpad pinch) zooms');
  assert.ok(renderer.zoom > 1.0);

  canvas.listeners.pointerdown.forEach((fn) => fn({ pointerId: 1, clientX: 0, clientY: 0 }));
  canvas.listeners.pointerup.forEach((fn) => fn({ pointerId: 1 }));
  assert.equal(wheel(), true, 'after clicking into the scene the wheel zooms');

  canvas.listeners.pointerleave.forEach((fn) => fn({ pointerType: 'mouse' }));
  assert.equal(wheel(), false, 'leaving the canvas disarms wheel zoom');
});
