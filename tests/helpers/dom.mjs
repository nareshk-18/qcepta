// Minimal browser globals so core/scene3d.js can render in Node.
globalThis.window = globalThis.window || {
  devicePixelRatio: 1,
  addEventListener: () => {}
};
globalThis.document = globalThis.document || {
  documentElement: { getAttribute: () => 'dark' }
};

/**
 * A canvas whose 2D context accepts every call used by the renderer.
 * With { record: true }, every fill() and stroke() is logged to canvas.paints as
 * { op, style }, where style is the fillStyle or strokeStyle in effect, so tests
 * can check the order in which shapes were painted.
 */
export function createMockCanvas({ record = false } = {}) {
  const listeners = {};
  const paints = [];
  const ctx = new Proxy({}, {
    get: (target, prop) => {
      if (prop in target) return target[prop];
      if (record && (prop === 'fill' || prop === 'stroke')) {
        return () => paints.push({ op: prop, style: prop === 'fill' ? target.fillStyle : target.strokeStyle });
      }
      return () => {};
    },
    set: (target, prop, value) => { target[prop] = value; return true; }
  });
  return {
    paints,
    clientWidth: 400,
    clientHeight: 300,
    width: 400,
    height: 300,
    listeners,
    addEventListener(type, fn) {
      (listeners[type] = listeners[type] || []).push(fn);
    },
    setPointerCapture() {},
    getContext: () => ctx
  };
}
