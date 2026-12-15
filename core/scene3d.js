/**
 * Classify a conic section formed by a plane at tiltDeg (from horizontal)
 * intersecting a double cone with half-angle coneHalfAngleDeg.
 */
export function classifyConic(tiltDeg, coneHalfAngleDeg = 45) {
  const t = Math.abs(tiltDeg);
  if (t < 1e-3) return 'circle';
  if (Math.abs(t - coneHalfAngleDeg) < 0.5) return 'parabola';
  return t < coneHalfAngleDeg ? 'ellipse' : 'hyperbola';
}

/**
 * Compute eccentricity e = sin(tilt) / cos(coneHalfAngle) = sin(tilt) / sin(90° - coneHalfAngle).
 * For standard 45° cone: e = sin(tilt) / sin(45°).
 */
export function conicEccentricity(tiltDeg, coneHalfAngleDeg = 45) {
  const tiltRad = (Math.abs(tiltDeg) * Math.PI) / 180;
  const coneRad = (coneHalfAngleDeg * Math.PI) / 180;
  return Math.sin(tiltRad) / Math.cos(coneRad);
}

const NO_DASH = [];

// project() scales by 6 / (6 - depth * 0.35): a pinhole camera whose eye sits at
// depth 6 / 0.35 on the axis through the screen centre.
const EYE_DEPTH = 6 / 0.35;

// Distances below this (scene units) count as lying in a plane.
const PLANE_EPS = 1e-6;

/**
 * Clip the infinite line ax + by + c = 0 to the square [-half, half]².
 * Returns the two end points [[x1, y1], [x2, y2]] ordered left to right (bottom to top for a
 * vertical line), or null when the line misses the square (or a = b = 0).
 */
export function clipLine2D(a, b, c, half) {
  const eps = 1e-9;
  if (Math.abs(a) < eps && Math.abs(b) < eps) return null;
  const pts = [];
  const push = (x, y) => {
    if (Math.abs(x) > half + eps || Math.abs(y) > half + eps) return;
    if (pts.some(([px, py]) => Math.hypot(px - x, py - y) < 1e-7)) return;
    pts.push([x, y]);
  };
  if (Math.abs(b) > eps) {
    push(-half, (-c + a * half) / b);
    push(half, (-c - a * half) / b);
  }
  if (Math.abs(a) > eps) {
    push((-c + b * half) / a, -half);
    push((-c - b * half) / a, half);
  }
  if (pts.length < 2) return null;
  // A line through a corner can yield extra points; keep the two farthest apart.
  let best = [pts[0], pts[1]];
  let bestD = -1;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d > bestD) { bestD = d; best = [pts[i], pts[j]]; }
    }
  }
  return best.sort((p, q) => (Math.abs(p[0] - q[0]) > 1e-9 ? p[0] - q[0] : p[1] - q[1]));
}

/** World half-size that scene data coordinates are scaled into (see `scene.extent`). */
export const WORLD_HALF = 1.5;

/**
 * Reusable 3D Canvas renderer with mouse/touch orbit, pinch-to-zoom, and wheel zoom.
 *
 * render() paints back to front: grid and axes first as a background, then the
 * translucent fills (planes, parallelograms, triangles, cone rims) in order of
 * mean depth, with every line, curve and arrowhead slotted between them. A stroke
 * is drawn after a fill when it lies on the viewer's side of the fill's plane
 * (or in the plane itself) and before it otherwise; strokes that cross a fill's
 * plane are cut there first, so a line piercing a plane is hidden only where it
 * is behind it. Points and labels come last so they stay readable.
 */
export class Scene3DRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.yaw = 0.65;
    this.pitch = 0.42;
    this.zoom = 1.0;
    this.viewLock = null; // null (free orbit) or 'xy' (fixed top-down 2D view)
    this.unitScale = 1; // data units → world units, set from scene.extent on render

    this._activePointers = new Map();
    this._dragging = false;
    this._lastX = 0;
    this._lastY = 0;
    this._pinchStartDist = null;
    this._pinchStartZoom = 1.0;
    this._autoRotateRaf = null;
    this.isAutoRotating = false;
    this._onAutoRotateChange = () => {};
    this._onDrawRequest = () => {};
    this._drawScheduled = false;
    this._wheelArmed = false;

    // While render() runs, drawing calls are queued here instead of painted.
    this._frame = null;
    this._queue = { fills: [], paths: [], heads: [], points: [], texts: [], items: [] };
    this._cuts = [];

    this._bindEvents();
  }

  /** Register callback invoked whenever camera or viewport changes. */
  onChange(cb) {
    this._onDrawRequest = cb;
  }

  /** Coalesce high-frequency redraws (drag, pinch, wheel, resize) into one per frame. */
  _scheduleDraw() {
    if (typeof requestAnimationFrame !== 'function') {
      this._onDrawRequest();
      return;
    }
    if (this._drawScheduled) return;
    this._drawScheduled = true;
    requestAnimationFrame(() => {
      this._drawScheduled = false;
      this._onDrawRequest();
    });
  }

  /** Register callback invoked when auto-rotate starts or stops. */
  onAutoRotateChange(cb) {
    this._onAutoRotateChange = cb;
  }

  /**
   * Lock the camera to a fixed view ('xy': top-down, x right, y up) or unlock it (null).
   * While locked, rotation (drag, arrow keys, presets, auto-rotate) is ignored; zoom still works.
   */
  setViewLock(mode) {
    this.viewLock = mode === 'xy' ? 'xy' : null;
    if (this.viewLock) {
      this.stopAutoRotate();
      this.yaw = 0;
      this.pitch = Math.PI / 2;
    }
  }

  /** Set camera yaw and pitch (clamped) and redraw. Ignored while the view is locked. */
  setView(yaw, pitch) {
    if (this.viewLock) return;
    this.yaw = yaw;
    this.pitch = Math.max(-1.45, Math.min(1.45, pitch));
    this._onDrawRequest();
  }

  /** Set camera zoom (clamped to [0.6, 2.0]) and redraw. */
  setZoom(nextZoom) {
    this.zoom = Math.max(0.6, Math.min(2.0, nextZoom));
    this._onDrawRequest();
  }

  /** Stop auto-rotation if active. */
  stopAutoRotate() {
    if (this._autoRotateRaf !== null) {
      cancelAnimationFrame(this._autoRotateRaf);
      this._autoRotateRaf = null;
    }
    if (this.isAutoRotating) {
      this.isAutoRotating = false;
      this._onAutoRotateChange(false);
    }
  }

  /** Toggle (or explicitly set) smooth yaw auto-rotation. */
  toggleAutoRotate(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !this.isAutoRotating;
    if (!next || this.viewLock) {
      this.stopAutoRotate();
      return false;
    }
    if (this.isAutoRotating) return true;
    this.isAutoRotating = true;
    this._onAutoRotateChange(true);

    let lastTs = null;
    const step = (ts) => {
      if (!this.isAutoRotating) return;
      if (lastTs !== null) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        this.yaw += dt * 0.55;
        this._onDrawRequest();
      }
      lastTs = ts;
      this._autoRotateRaf = requestAnimationFrame(step);
    };
    this._autoRotateRaf = requestAnimationFrame(step);
    return true;
  }

  /** Reset camera to default isometric angle and zoom. */
  resetCamera() {
    this.stopAutoRotate();
    this.yaw = this.viewLock ? 0 : 0.65;
    this.pitch = this.viewLock ? Math.PI / 2 : 0.42;
    this.zoom = 1.0;
    this._onDrawRequest();
  }

  getThemePalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      fg: isLight ? '#0f172a' : '#eef2ff',
      muted: isLight ? '#64748b' : '#94a3b8',
      axis: isLight ? 'rgba(100,116,139,0.45)' : 'rgba(148,163,184,0.35)',
      grid: isLight ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.12)',
      cube: isLight ? 'rgba(71,85,105,0.45)' : 'rgba(148,163,184,0.40)',
      planeFill: isLight ? 'rgba(124,58,237,0.10)' : 'rgba(167,139,250,0.12)',
      planeStroke: isLight ? 'rgba(124,58,237,0.45)' : 'rgba(167,139,250,0.45)',
      coneFill: isLight ? 'rgba(217,119,6,0.08)' : 'rgba(251,191,36,0.07)',
      coneStroke: isLight ? 'rgba(217,119,6,0.40)' : 'rgba(251,191,36,0.35)',
      blue: isLight ? '#0284c7' : '#38bdf8',
      green: isLight ? '#059669' : '#34d399',
      amber: isLight ? '#d97706' : '#fbbf24',
      rose: isLight ? '#e11d48' : '#fb7185',
      triFill: isLight ? 'rgba(225,29,72,0.10)' : 'rgba(251,113,133,0.14)'
    };
  }

  project(x, y, z, w, h) {
    x *= this.unitScale;
    y *= this.unitScale;
    z *= this.unitScale;
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);

    const x1 = x * cy - y * sy;
    const y1 = x * sy + y * cy;
    const y2 = y1 * cp - z * sp;
    const z2 = y1 * sp + z * cp;

    // Screen right is x1 and screen up is z2, so the viewer looks from the
    // x1 × z2 = −y2 side: depth (larger = nearer the viewer) is −y2.
    const depth = -y2;
    const scale = Math.min(w, h) * 0.25 * this.zoom;
    const persp = 6 / (6 - depth * 0.35);

    return {
      x: w / 2 + x1 * scale * persp,
      y: h / 2 - z2 * scale * persp,
      depth
    };
  }

  arrow3D(p1, p2, color, width = 2.4, headSize = 9) {
    const len3 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]);
    if (len3 < 1e-6) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const a = this.project(p1[0], p1[1], p1[2], w, h);
    const b = this.project(p2[0], p2[1], p2[2], w, h);
    if (this._frame) {
      this._frame.paths.push({ pts: [p1, p2], color, width, dash: NO_DASH, cap: 'round' });
      this._frame.heads.push({ tip: p2, a, b, color, headSize });
      return;
    }
    this._strokeScreen([a, b], color, width, NO_DASH, 'round', 0);
    this._drawArrowHead(a, b, color, headSize);
  }

  /** Filled arrowhead at screen point b, pointing away from screen point a. */
  _drawArrowHead(a, b, color, headSize) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (Math.hypot(dx, dy) < 4) return;
    const ang = Math.atan2(dy, dx);
    const spread = 0.42;
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - headSize * Math.cos(ang - spread), b.y - headSize * Math.sin(ang - spread));
    ctx.lineTo(b.x - headSize * Math.cos(ang + spread), b.y - headSize * Math.sin(ang + spread));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /** Stroke an open polyline of already-projected points. */
  _strokeScreen(pts, color, width, dash, cap, dashOffset) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.setLineDash(dash);
    ctx.lineDashOffset = dashOffset;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  line3D(p1, p2, color, width = 2, dash = NO_DASH) {
    this.polyline3D([p1, p2], color, width, dash);
  }

  /** Stroke a 3D polyline (queued for depth sorting while render() runs). */
  polyline3D(pts, color, width = 2, dash = NO_DASH) {
    if (pts.length < 2) return;
    if (this._frame) {
      this._frame.paths.push({ pts, color, width, dash, cap: 'butt' });
      return;
    }
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const screen = pts.map((p) => this.project(p[0], p[1], p[2], w, h));
    this._strokeScreen(screen, color, width, dash, 'butt', 0);
  }

  point3D(p, color, r = 4, label = '', dx = 6, dy = -6) {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const pt = this.project(p[0], p[1], p[2], w, h);
    const item = { pt, color, r, label, dx, dy };
    if (this._frame) this._frame.points.push(item);
    else this._drawPoint(item);
  }

  _drawPoint({ pt, color, r, label, dx, dy }) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = Math.max(0.45, Math.min(1, 0.78 + pt.depth * 0.22));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
    ctx.fill();
    if (label) {
      ctx.font = '12px Inter, system-ui, sans-serif';
      ctx.fillText(label, pt.x + dx, pt.y + dy);
    }
    ctx.restore();
  }

  /** Fill (and optionally outline) a planar 3D polygon; queued for depth sorting during render(). */
  fill3D(verts, fillStyle, strokeStyle = null, lineWidth = 1.4) {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const screen = verts.map((p) => this.project(p[0], p[1], p[2], w, h));
    const item = { verts, screen, fillStyle, strokeStyle, lineWidth };
    if (this._frame) this._frame.fills.push(item);
    else this._drawFill(item);
  }

  _drawFill({ screen, fillStyle, strokeStyle, lineWidth }) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    screen.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.closePath();
    ctx.fill();
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Screen-space text that always stays on top of the scene. */
  _text(str, x, y, color, font) {
    const item = { str, x, y, color, font };
    if (this._frame) this._frame.texts.push(item);
    else this._drawText(item);
  }

  _drawText({ str, x, y, color, font }) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  drawGrid(c, halfSize = 1.5, step = 0.5) {
    const count = Math.round(halfSize / step);
    for (let i = -count; i <= count; i++) {
      const v = i * step;
      if (Math.abs(v) < 1e-6) continue;
      this.line3D([-halfSize, v, 0], [halfSize, v, 0], c.grid, 1);
      this.line3D([v, -halfSize, 0], [v, halfSize, 0], c.grid, 1);
    }
  }

  /** Draw a filled parallelogram spanned by vectors a and b from origin. */
  drawParallelogram(a, b, c, origin = [0, 0, 0]) {
    const add = (u, v) => [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
    const p0 = origin;
    const p1 = add(origin, a);
    const p2 = add(p1, b);
    const p3 = add(origin, b);
    this.fill3D([p0, p1, p2, p3], c.planeFill, c.planeStroke, 1.4);
  }

  /** Draw a wireframe parallelepiped spanned by vectors a, b, and v from origin. */
  drawParallelepiped(a, b, v, c, origin = [0, 0, 0]) {
    const add = (u, w) => [u[0] + w[0], u[1] + w[1], u[2] + w[2]];
    const p000 = origin;
    const p100 = add(origin, a);
    const p010 = add(origin, b);
    const p110 = add(p100, b);
    const p001 = add(origin, v);
    const p101 = add(p100, v);
    const p011 = add(p010, v);
    const p111 = add(p110, v);

    const verts = [p000, p100, p110, p010, p001, p101, p111, p011];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    edges.forEach(([i, j]) => this.line3D(verts[i], verts[j], c.cube, 1.5));
    this.drawParallelogram(a, b, c, origin);
  }

  drawAxes(c, len = 1.6) {
    this.line3D([-len, 0, 0], [len, 0, 0], c.axis, 1.2, [4, 4]);
    this.line3D([0, -len, 0], [0, len, 0], c.axis, 1.2, [4, 4]);
    this.line3D([0, 0, -len], [0, 0, len], c.axis, 1.2, [4, 4]);
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.ctx.fillStyle = c.muted;
    this.ctx.font = '12px Inter, system-ui, sans-serif';
    const px = this.project(len + 0.12, 0, 0, w, h);
    const py = this.project(0, len + 0.12, 0, w, h);
    const pz = this.project(0, 0, len + 0.12, w, h);
    this.ctx.fillText('x', px.x, px.y);
    this.ctx.fillText('y', py.x, py.y);
    this.ctx.fillText('z', pz.x, pz.y);
  }

  drawUnitCube(c, offset = [-0.5, -0.5, -0.5], scale = 1.2) {
    const v = [
      [0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0],
      [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]
    ].map(([x, y, z]) => [
      (x + offset[0]) * scale,
      (y + offset[1]) * scale,
      (z + offset[2]) * scale
    ]);

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    edges.forEach(([i, j]) => this.line3D(v[i], v[j], c.cube, 1.5));
    return v;
  }

  drawCone(c, radius = 1.15, steps = 24) {
    for (const sign of [1, -1]) {
      const rim = [];
      for (let i = 0; i < steps; i++) {
        const ang = (i / steps) * Math.PI * 2;
        rim.push([radius * Math.cos(ang), radius * Math.sin(ang), sign * radius]);
      }
      this.fill3D(rim, c.coneFill, c.coneStroke, 1.2);
    }
    // Draw 4 slant generator lines to give clear 3D cone volume
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2;
      const x = radius * Math.cos(ang);
      const y = radius * Math.sin(ang);
      this.line3D([x, y, radius], [-x, -y, -radius], c.coneStroke, 1.1);
    }
  }

  /** Draw the 3D intersection curve of a tilted plane slicing a 45-degree double cone. */
  drawConicSlice(c, { tiltDeg = 20, offsetZ = 0.55, maxR = 1.15 } = {}) {
    const tiltRad = (tiltDeg * Math.PI) / 180;
    const tanTilt = Math.tan(tiltRad);
    const steps = 160;

    for (const nappe of [1, -1]) {
      let run = [];
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * Math.PI * 2;
        const cosT = Math.cos(th);
        const denom = nappe === 1 ? 1 - cosT * tanTilt : 1 + cosT * tanTilt;
        const r = Math.abs(denom) > 1e-4 ? (nappe === 1 ? offsetZ / denom : -offsetZ / denom) : -1;

        if (r > 0 && r <= maxR) {
          run.push([r * cosT, r * Math.sin(th), nappe * r]);
        } else if (run.length) {
          this.polyline3D(run, c.rose, 2.8);
          run = [];
        }
      }
      this.polyline3D(run, c.rose, 2.8);
    }
  }

  drawPlaneNormal(nx, ny, nz, c, options = {}) {
    const nLen = Math.hypot(nx, ny, nz);
    if (nLen < 1e-6) return;
    const n = [nx / nLen, ny / nLen, nz / nLen];
    const ref = Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
    let u = [
      n[1] * ref[2] - n[2] * ref[1],
      n[2] * ref[0] - n[0] * ref[2],
      n[0] * ref[1] - n[1] * ref[0]
    ];
    const uLen = Math.hypot(...u);
    u = u.map((x) => x / uLen);
    const v = [
      n[1] * u[2] - n[2] * u[1],
      n[2] * u[0] - n[0] * u[2],
      n[0] * u[1] - n[1] * u[0]
    ];

    const s = options.size ?? 1.45;
    const origin = options.origin || [0, 0, 0];
    const verts = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([a, b]) => [
      origin[0] + a * u[0] + b * v[0],
      origin[1] + a * u[1] + b * v[1],
      origin[2] + a * u[2] + b * v[2]
    ]);
    this.fill3D(verts, options.fill || c.planeFill, options.stroke || c.planeStroke, 1.4);
  }

  drawTwoLines(d1, d2, c, angleLabel = '') {
    const len1 = Math.hypot(...d1);
    const len2 = Math.hypot(...d2);
    const u1 = d1.map((x) => x / len1);
    const u2 = d2.map((x) => x / len2);
    const ext = 1.4;
    this.line3D(u1.map((x) => -x * ext), u1.map((x) => x * ext), c.blue, 2.8);
    this.line3D(u2.map((x) => -x * ext), u2.map((x) => x * ext), c.green, 2.8);
    this.point3D([0, 0, 0], c.fg, 4, 'O');
    this.point3D(u1.map((x) => x * 1.15), c.blue, 4.5, `(${d1.join(',')})`);
    this.point3D(u2.map((x) => x * 1.15), c.green, 4.5, `(${d2.join(',')})`);

    if (angleLabel) {
      const arc = [];
      for (let i = 0; i <= 18; i++) {
        const t = i / 18;
        const vec = [u1[0] * (1 - t) + u2[0] * t, u1[1] * (1 - t) + u2[1] * t, u1[2] * (1 - t) + u2[2] * t];
        const vl = Math.hypot(...vec);
        arc.push(vec.map((x) => (x / vl) * 0.55));
      }
      this.polyline3D(arc, c.rose, 2.2);
      const w = this.canvas.clientWidth;
      const h = this.canvas.clientHeight;
      const mid = [u1[0] + u2[0], u1[1] + u2[1], u1[2] + u2[2]];
      const ml = Math.hypot(...mid);
      const lp = this.project((mid[0] / ml) * 0.72, (mid[1] / ml) * 0.72, (mid[2] / ml) * 0.72, w, h);
      this._text(angleLabel, lp.x - 14, lp.y + 4, c.rose, 'bold 12px Inter, system-ui, sans-serif');
    }
  }

  /**
   * Draw a filled triangle with coloured sides and vertex labels.
   * By default the triangle is centred and scaled to fit the view; pass normalize = false
   * to draw it at its true coordinates (used by scenes that set `extent`).
   */
  drawTriangle3D(A, B, C, rightIdx, labels, c, showLengths = true, normalize = true) {
    let pA = A;
    let pB = B;
    let pC = C;
    if (normalize) {
      const cx = (A[0] + B[0] + C[0]) / 3;
      const cy = (A[1] + B[1] + C[1]) / 3;
      const cz = (A[2] + B[2] + C[2]) / 3;
      const pts = [A, B, C].map(([x, y, z]) => [x - cx, y - cy, z - cz]);
      const maxR = Math.max(...pts.map((p) => Math.hypot(...p))) || 1;
      const s = 1.35 / maxR;
      [pA, pB, pC] = pts.map((p) => p.map((v) => v * s));
    }

    this.fill3D([pA, pB, pC], c.triFill);

    this.line3D(pA, pB, c.blue, 2.6);
    this.line3D(pB, pC, c.green, 2.6);
    this.line3D(pC, pA, c.amber, 2.6);

    const arr = [pA, pB, pC];
    if (Number.isInteger(rightIdx) && rightIdx >= 0 && rightIdx <= 2) {
      this._drawRightAngleMarker(arr, rightIdx, c);
    }

    this.point3D(pA, c.fg, 4.5, labels[0]);
    this.point3D(pB, c.fg, 4.5, labels[1]);
    this.point3D(pC, c.fg, 4.5, labels[2]);

    if (showLengths) {
      const mid = (p1, p2) => [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, (p1[2] + p2[2]) / 2];
      this.point3D(mid(pA, pB), c.blue, 0.1, labels[3], 4, -4);
      this.point3D(mid(pB, pC), c.green, 0.1, labels[4], 4, -4);
      this.point3D(mid(pC, pA), c.amber, 0.1, labels[5], 4, -4);
    }
  }

  /** Draw the small square marking a right angle at vertex arr[rightIdx]. */
  _drawRightAngleMarker(arr, rightIdx, c) {
    const V = arr[rightIdx];
    const P1 = arr[(rightIdx + 1) % 3];
    const P2 = arr[(rightIdx + 2) % 3];
    const u1 = [P1[0] - V[0], P1[1] - V[1], P1[2] - V[2]];
    const u2 = [P2[0] - V[0], P2[1] - V[1], P2[2] - V[2]];
    const l1 = Math.hypot(...u1);
    const l2 = Math.hypot(...u2);
    const d = 0.22;
    const q1 = V.map((v, i) => v + (u1[i] / l1) * d);
    const q2 = V.map((v, i) => v + (u2[i] / l2) * d);
    const q3 = V.map((v, i) => v + (u1[i] / l1) * d + (u2[i] / l2) * d);
    this.line3D(q1, q3, c.rose, 2);
    this.line3D(q2, q3, c.rose, 2);
  }

  /** Render a declarative 3D scene specification with active layer toggles. */
  render(sceneSpec, layerState = {}) {
    const dpr = window.devicePixelRatio || 1;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (this.canvas.width !== Math.floor(w * dpr) || this.canvas.height !== Math.floor(h * dpr)) {
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
    }
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.clearRect(0, 0, w, h);

    if (!sceneSpec) return;
    this.unitScale = sceneSpec.extent > 0 ? WORLD_HALF / sceneSpec.extent : 1;
    const c = this.getThemePalette();
    const isVisible = (toggleId) => !toggleId || Boolean(layerState[toggleId]);

    if (sceneSpec.grid && isVisible(sceneSpec.grid.toggleId)) {
      this.drawGrid(c, sceneSpec.grid.halfSize ?? 1.5, sceneSpec.grid.step ?? 0.5);
    }

    if (sceneSpec.axes) {
      this.drawAxes(c, sceneSpec.axes);
    }

    // Everything else is queued, then painted back to front by _flushFrame().
    const q = this._queue;
    q.fills.length = q.paths.length = q.heads.length = q.points.length = q.texts.length = 0;
    this._frame = q;
    try {
      this._queueScene(sceneSpec, c, isVisible);
    } finally {
      this._frame = null;
    }
    this._flushFrame(q);
  }

  _queueScene(sceneSpec, c, isVisible) {
    if (sceneSpec.cube && isVisible(sceneSpec.cube.toggleId)) {
      this.drawUnitCube(c, sceneSpec.cube.offset || [-0.5, -0.5, -0.5], sceneSpec.cube.scale || 1.4);
    }

    if (sceneSpec.cubeDiagonals && isVisible(sceneSpec.cubeDiagonals.toggleId)) {
      const s = sceneSpec.cubeDiagonals.halfSize ?? 0.7;
      this.line3D([-s, -s, -s], [s, s, s], c.amber, 2.2);
      this.line3D([s, -s, -s], [-s, s, s], c.amber, 2.2);
      this.line3D([-s, s, -s], [s, -s, s], c.amber, 2.2);
      this.line3D([-s, -s, s], [s, s, -s], c.amber, 2.2);
    }

    if (sceneSpec.cone && isVisible(sceneSpec.cone.toggleId)) {
      this.drawCone(c, sceneSpec.cone.radius ?? 1.15, sceneSpec.cone.steps ?? 24);
    }

    if (sceneSpec.conicSlice && isVisible(sceneSpec.conicSlice.toggleId)) {
      this.drawConicSlice(c, sceneSpec.conicSlice);
    }

    if (sceneSpec.plane && isVisible(sceneSpec.plane.toggleId)) {
      const [nx, ny, nz] = sceneSpec.plane.normal;
      this.drawPlaneNormal(nx, ny, nz, c, sceneSpec.plane);
    }

    if (sceneSpec.planes) {
      sceneSpec.planes.forEach((pl) => {
        if (!isVisible(pl.toggleId)) return;
        const [nx, ny, nz] = pl.normal;
        this.drawPlaneNormal(nx, ny, nz, c, pl);
      });
    }

    if (sceneSpec.twoLines) {
      const { d1, d2, angleLabel, angleToggleId } = sceneSpec.twoLines;
      const label = angleToggleId && !isVisible(angleToggleId) ? '' : (angleLabel || '');
      this.drawTwoLines(d1, d2, c, label);
    }

    if (sceneSpec.extraLines) {
      sceneSpec.extraLines.forEach((line) => {
        if (!isVisible(line.toggleId)) return;
        const color = c[line.colorKey] || line.color || c.rose;
        this.line3D(line.from, line.to, color, line.width ?? 2, line.dash || []);
      });
    }

    if (sceneSpec.lines2d) {
      const half = sceneSpec.extent > 0 ? sceneSpec.extent : WORLD_HALF;
      sceneSpec.lines2d.forEach((ln) => {
        if (!isVisible(ln.toggleId)) return;
        const seg = clipLine2D(ln.a, ln.b, ln.c, half);
        if (!seg) return;
        const color = c[ln.colorKey] || ln.color || c.blue;
        const [p, q] = seg;
        this.line3D([p[0], p[1], 0], [q[0], q[1], 0], color, ln.width ?? 2, ln.dash || []);
        if (ln.label) this._label2D(ln.labelAt === 'start' ? p : q, color, ln.label);
      });
    }

    if (sceneSpec.curves2d) {
      sceneSpec.curves2d.forEach((curve) => {
        if (!isVisible(curve.toggleId)) return;
        const pts = curve.points || [];
        const color = c[curve.colorKey] || curve.color || c.blue;
        const width = curve.width ?? 2.4;
        const dash = curve.dash || [];
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1];
          const [x1, y1] = pts[i];
          if (Number.isFinite(x0) && Number.isFinite(y0) && Number.isFinite(x1) && Number.isFinite(y1)) {
            this.line3D([x0, y0, 0], [x1, y1, 0], color, width, dash);
          }
        }
      });
    }

    if (sceneSpec.parallelogram && isVisible(sceneSpec.parallelogram.toggleId)) {
      const { a, b, origin } = sceneSpec.parallelogram;
      this.drawParallelogram(a, b, c, origin || [0, 0, 0]);
    }

    if (sceneSpec.parallelepiped && isVisible(sceneSpec.parallelepiped.toggleId)) {
      const { a, b, v, origin } = sceneSpec.parallelepiped;
      this.drawParallelepiped(a, b, v, c, origin || [0, 0, 0]);
    }

    if (sceneSpec.vectors) {
      sceneSpec.vectors.forEach((vec) => {
        if (!isVisible(vec.toggleId)) return;
        const color = c[vec.colorKey] || vec.color || c.blue;
        const from = vec.from || [0, 0, 0];
        if (vec.dashed) {
          this.line3D(from, vec.to, color, vec.width ?? 2, [4, 4]);
        } else {
          this.arrow3D(from, vec.to, color, vec.width ?? 2.8, 9);
        }
        if (vec.label) {
          this.point3D(vec.to, color, 3.5, vec.label);
        }
      });
    }

    if (sceneSpec.ray && isVisible(sceneSpec.ray.toggleId)) {
      this.arrow3D([0, 0, 0], sceneSpec.ray.point, c.blue, 3, 10);
      this.point3D(sceneSpec.ray.point, c.blue, 4, sceneSpec.ray.label || '');
    }

    if (sceneSpec.points) {
      sceneSpec.points.forEach((pt) => {
        if (!isVisible(pt.toggleId)) return;
        const color = c[pt.colorKey] || pt.color || c.rose;
        this.point3D(pt.point, color, pt.r ?? 4.5, pt.label || '');
      });
    }

    if (sceneSpec.triangle) {
      const { vertices, rightIdx, labels, lengthsToggleId } = sceneSpec.triangle;
      this.drawTriangle3D(
        vertices[0],
        vertices[1],
        vertices[2],
        rightIdx,
        labels,
        c,
        isVisible(lengthsToggleId),
        !(sceneSpec.extent > 0)
      );
    }
  }

  /** The camera's eye position in world coordinates (inverse of project()'s rotation). */
  _eyeWorld() {
    // The view-space point (x1, y2, z2) = (0, -EYE_DEPTH, 0), rotated back to world space.
    // Divide by unitScale: queued vertices are in data units, project() scales them to world units.
    const cp = Math.cos(this.pitch);
    const k = EYE_DEPTH / (this.unitScale || 1);
    return [-k * cp * Math.sin(this.yaw), -k * cp * Math.cos(this.yaw), k * Math.sin(this.pitch)];
  }

  /** Give a queued fill its plane (unit normal n, point q), eye side, mean depth and screen bounds. */
  _prepareFill(F, eye) {
    const v = F.verts;
    let nx = 0, ny = 0, nz = 0, depth = 0;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i < v.length; i++) {
      // Newell's method: robust normal for any planar polygon.
      const a = v[i];
      const b = v[(i + 1) % v.length];
      nx += (a[1] - b[1]) * (a[2] + b[2]);
      ny += (a[2] - b[2]) * (a[0] + b[0]);
      nz += (a[0] - b[0]) * (a[1] + b[1]);
      const s = F.screen[i];
      depth += s.depth;
      if (s.x < minX) minX = s.x;
      if (s.x > maxX) maxX = s.x;
      if (s.y < minY) minY = s.y;
      if (s.y > maxY) maxY = s.y;
    }
    const len = Math.hypot(nx, ny, nz);
    F.n = len > 1e-12 ? [nx / len, ny / len, nz / len] : null;
    F.q = v[0];
    F.eyeSide = F.n ? this._planeDist(F, eye) : 0;
    F.depth = depth / v.length;
    F.minX = minX; F.minY = minY; F.maxX = maxX; F.maxY = maxY;
  }

  _planeDist(F, p) {
    const n = F.n;
    const q = F.q;
    return n[0] * (p[0] - q[0]) + n[1] * (p[1] - q[1]) + n[2] * (p[2] - q[2]);
  }

  /**
   * Index of the gap between depth-sorted fills where a stroke belongs: just after the
   * last fill it overlaps on screen and lies in front of (or in the plane of), so no
   * fill paints over anything nearer the viewer.
   */
  _slotFor(p, minX, minY, maxX, maxY, fills) {
    let slot = 0;
    for (let i = 0; i < fills.length; i++) {
      const F = fills[i];
      if (maxX < F.minX || minX > F.maxX || maxY < F.minY || minY > F.maxY) continue;
      if (!F.n || Math.abs(F.eyeSide) < PLANE_EPS) { slot = i + 1; continue; }
      const d = this._planeDist(F, p);
      if (Math.abs(d) < PLANE_EPS || d * F.eyeSide > 0) slot = i + 1;
    }
    return slot;
  }

  /** Cut a queued polyline where it crosses any fill's plane and group the pieces into runs by slot. */
  _splitPath(path, fills, w, h, out) {
    const pts = path.pts;
    const pad = path.width;
    const cuts = this._cuts;
    let A = pts[0];
    let sA = this.project(A[0], A[1], A[2], w, h);
    let run = null;
    let dashOffset = 0;

    for (let k = 1; k < pts.length; k++) {
      const B = pts[k];
      cuts.length = 0;
      for (let i = 0; i < fills.length; i++) {
        const F = fills[i];
        if (!F.n) continue;
        const dA = this._planeDist(F, A);
        const dB = this._planeDist(F, B);
        if ((dA > PLANE_EPS && dB < -PLANE_EPS) || (dA < -PLANE_EPS && dB > PLANE_EPS)) cuts.push(dA / (dA - dB));
      }
      if (cuts.length > 1) cuts.sort((x, y) => x - y);

      let P0 = A;
      let s0 = sA;
      for (let j = 0; j <= cuts.length; j++) {
        let P1 = B;
        if (j < cuts.length) {
          const t = cuts[j];
          P1 = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
        }
        const s1 = j < cuts.length ? this.project(P1[0], P1[1], P1[2], w, h) : this.project(B[0], B[1], B[2], w, h);
        const mid = [(P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2, (P0[2] + P1[2]) / 2];
        const slot = this._slotFor(
          mid,
          Math.min(s0.x, s1.x) - pad, Math.min(s0.y, s1.y) - pad,
          Math.max(s0.x, s1.x) + pad, Math.max(s0.y, s1.y) + pad,
          fills
        );
        if (!run || run.slot !== slot) {
          if (run) out.push(run);
          run = { kind: 'path', slot, depth: s0.depth, path, screen: [s0], dashOffset };
        }
        run.screen.push(s1);
        run.depth += s1.depth;
        dashOffset += Math.hypot(s1.x - s0.x, s1.y - s0.y);
        P0 = P1;
        s0 = s1;
      }
      A = B;
      sA = s0;
    }
    if (run) out.push(run);
  }

  /** Paint a queued frame back to front. */
  _flushFrame(q) {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const eye = this._eyeWorld();
    const { fills, items } = q;
    items.length = 0;

    for (const F of fills) this._prepareFill(F, eye);
    fills.sort((a, b) => a.depth - b.depth);

    for (const path of q.paths) this._splitPath(path, fills, w, h, items);
    for (const run of items) run.depth /= run.screen.length;
    for (const head of q.heads) {
      const { b, tip, headSize } = head;
      head.kind = 'head';
      head.depth = b.depth;
      head.slot = this._slotFor(tip, b.x - headSize, b.y - headSize, b.x + headSize, b.y + headSize, fills);
      items.push(head);
    }
    items.sort((a, b) => a.slot - b.slot || a.depth - b.depth);

    let i = 0;
    for (let s = 0; s <= fills.length; s++) {
      for (; i < items.length && items[i].slot === s; i++) {
        const it = items[i];
        if (it.kind === 'head') {
          this._drawArrowHead(it.a, it.b, it.color, it.headSize);
        } else {
          const p = it.path;
          this._strokeScreen(it.screen, p.color, p.width, p.dash, p.cap, it.dashOffset);
        }
      }
      if (s < fills.length) this._drawFill(fills[s]);
    }

    q.points.sort((a, b) => a.pt.depth - b.pt.depth);
    for (const pt of q.points) this._drawPoint(pt);
    for (const t of q.texts) this._drawText(t);
    items.length = 0;
  }

  /**
   * Text label just inside the canvas near a 2D scene point. Queued with the other
   * screen-space text, so it is painted after (on top of) every line and fill.
   */
  _label2D(p, color, text) {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const pt = this.project(p[0], p[1], 0, w, h);
    const font = '12px Inter, system-ui, sans-serif';
    this.ctx.font = font;
    const tw = this.ctx.measureText?.(text)?.width ?? text.length * 7;
    const x = Math.max(4, Math.min(w - tw - 4, pt.x + 6));
    const y = Math.max(14, Math.min(h - 6, pt.y - 6));
    this._text(text, x, y, color, font);
  }

  _getPinchDistance() {
    const pts = Array.from(this._activePointers.values());
    if (pts.length < 2) return null;
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  _bindEvents() {
    const canvas = this.canvas;

    canvas.addEventListener('pointerdown', (e) => {
      this._wheelArmed = true;
      this.stopAutoRotate();
      this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      canvas.setPointerCapture(e.pointerId);
      if (this._activePointers.size === 1) {
        this._dragging = true;
        this._lastX = e.clientX;
        this._lastY = e.clientY;
        this._pinchStartDist = null;
      } else if (this._activePointers.size === 2) {
        this._dragging = false;
        this._pinchStartDist = this._getPinchDistance();
        this._pinchStartZoom = this.zoom;
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this._activePointers.has(e.pointerId)) return;
      this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this._activePointers.size === 2 && this._pinchStartDist) {
        const dist = this._getPinchDistance();
        if (dist) {
          this.zoom = Math.max(0.6, Math.min(2.0, this._pinchStartZoom * (dist / this._pinchStartDist)));
          this._scheduleDraw();
        }
        return;
      }

      if (!this._dragging || this._activePointers.size !== 1 || this.viewLock) return;
      this.yaw += (e.clientX - this._lastX) * 0.01;
      this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch + (e.clientY - this._lastY) * 0.01));
      this._lastX = e.clientX;
      this._lastY = e.clientY;
      this._scheduleDraw();
    });

    const endPointer = (e) => {
      this._activePointers.delete(e.pointerId);
      if (this._activePointers.size < 2) {
        this._pinchStartDist = null;
      }
      if (this._activePointers.size === 1) {
        const [remaining] = this._activePointers.values();
        this._dragging = true;
        this._lastX = remaining.x;
        this._lastY = remaining.y;
      } else {
        this._dragging = false;
      }
    };

    canvas.addEventListener('pointerup', endPointer);
    canvas.addEventListener('pointercancel', endPointer);

    // Let the page scroll past the canvas: the wheel zooms only after the user
    // clicks into the scene, or with Ctrl/⌘ held (trackpad pinch sends ctrlKey).
    canvas.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') this._wheelArmed = false;
    });
    canvas.addEventListener('wheel', (e) => {
      if (!this._wheelArmed && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      this.zoom = Math.max(0.6, Math.min(2.0, this.zoom - e.deltaY * 0.001));
      this._scheduleDraw();
    }, { passive: false });

    // Redraw when the canvas itself changes size (not only on window resize),
    // e.g. when a scrollbar appears after revealing more steps.
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(() => this._scheduleDraw()).observe(canvas);
    } else {
      window.addEventListener('resize', () => this._scheduleDraw());
    }
  }
}
