// Minimal browser globals so core/scene3d.js can render in Node.
globalThis.window = globalThis.window || {
  devicePixelRatio: 1,
  addEventListener: () => {}
};
globalThis.document = globalThis.document || {
  documentElement: { getAttribute: () => 'dark' }
};

/** A canvas whose 2D context records nothing but accepts every call used by the renderer. */
export function createMockCanvas() {
  const listeners = {};
  const ctx = new Proxy({}, {
    get: (target, prop) => (prop in target ? target[prop] : () => {}),
    set: (target, prop, value) => { target[prop] = value; return true; }
  });
  return {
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
