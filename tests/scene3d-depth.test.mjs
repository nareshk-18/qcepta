import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockCanvas } from './helpers/dom.mjs';
import { Scene3DRenderer } from '../core/scene3d.js';

/**
 * Render a scene with the camera on the -y side (yaw 0, pitch 0), so smaller y is
 * nearer the viewer, and return the styles of the fills and strokes in paint order,
 * keeping only the styles named in `keep`.
 */
function paintOrder(scene, keep, { yaw = 0, pitch = 0 } = {}) {
  const canvas = createMockCanvas({ record: true });
  const renderer = new Scene3DRenderer(canvas);
  renderer.yaw = yaw;
  renderer.pitch = pitch;
  renderer.render(scene);
  return canvas.paints.filter((p) => keep.includes(p.style)).map((p) => `${p.op}:${p.style}`);
}

test('depth grows toward the viewer the picture is drawn for', () => {
  const renderer = new Scene3DRenderer(createMockCanvas());
  // XY preset: x drawn rightwards and y upwards, i.e. looking down on the XY plane, so +z faces the viewer.
  renderer.yaw = 0;
  renderer.pitch = 1.45;
  assert.ok(renderer.project(0, 0, 1, 400, 300).depth > renderer.project(0, 0, -1, 400, 300).depth);
  // At any angle the picture must not be mirrored: if the drawn x and z axes turn
  // anticlockwise on screen, x × z = −y points out of the screen, so −y must gain depth.
  for (const [yaw, pitch] of [[0.65, 0.42], [2.5, -0.9], [-1.2, 1.1]]) {
    renderer.yaw = yaw;
    renderer.pitch = pitch;
    const at = (x, y, z) => renderer.project(x, y, z, 400, 300);
    const o = at(0, 0, 0);
    const ex = at(0.1, 0, 0);
    const ez = at(0, 0, 0.1);
    // Screen y grows downwards, hence the minus signs.
    const turn = (ex.x - o.x) * -(ez.y - o.y) - -(ex.y - o.y) * (ez.x - o.x);
    assert.equal(Math.sign(at(0, -0.1, 0).depth - o.depth), Math.sign(turn), `mirrored at yaw ${yaw}, pitch ${pitch}`);
  }
});

const wall = { normal: [0, 1, 0], size: 1, fill: 'plane', stroke: 'plane-edge' };

test('strokes are painted far to near, whatever their order in the scene', () => {
  const scene = {
    extraLines: [
      { from: [-0.5, -0.8, 0], to: [0.5, -0.8, 0.2], color: 'near' },
      { from: [-0.5, 0.8, 0.2], to: [0.5, 0.8, 0], color: 'far' }
    ]
  };
  assert.deepEqual(paintOrder(scene, ['near', 'far']), ['stroke:far', 'stroke:near']);
  // Turn the camera round: the other line is now nearer and must be painted last.
  assert.deepEqual(paintOrder(scene, ['near', 'far'], { yaw: Math.PI }), ['stroke:near', 'stroke:far']);
});

test('a translucent plane is painted between the strokes behind it and those in front', () => {
  const scene = {
    plane: wall,
    vectors: [
      { from: [-0.4, -0.5, 0], to: [0.4, -0.5, 0.3], color: 'front' },
      { from: [-0.4, 0.5, 0], to: [0.4, 0.5, 0.3], color: 'back' }
    ]
  };
  // Each arrow is a shaft (stroke) plus a head (fill).
  assert.deepEqual(paintOrder(scene, ['front', 'back', 'plane']), [
    'stroke:back', 'fill:back', 'fill:plane', 'stroke:front', 'fill:front'
  ]);
});

test('a line piercing a plane is cut there: only its far part is painted under the plane', () => {
  const scene = { plane: wall, extraLines: [{ from: [0.3, -1, 0.2], to: [-0.3, 1, -0.2], color: 'pierce' }] };
  assert.deepEqual(paintOrder(scene, ['pierce', 'plane']), ['stroke:pierce', 'fill:plane', 'stroke:pierce']);
});

test('strokes lying in a plane (e.g. a curve in its cutting plane) are painted on top of it', () => {
  const scene = {
    extraLines: [{ from: [-0.5, 0, 0], to: [0.5, 0, 0.3], color: 'inplane' }],
    plane: wall
  };
  assert.deepEqual(paintOrder(scene, ['inplane', 'plane']), ['fill:plane', 'stroke:inplane']);
  assert.deepEqual(paintOrder(scene, ['inplane', 'plane'], { yaw: Math.PI }), ['fill:plane', 'stroke:inplane']);
});

test('points and labels are painted after everything else', () => {
  const scene = {
    plane: wall,
    points: [{ point: [0, 0.5, 0], color: 'pt' }],
    extraLines: [{ from: [-0.5, -0.5, 0], to: [0.5, -0.5, 0], color: 'line' }]
  };
  assert.deepEqual(paintOrder(scene, ['pt', 'line', 'plane']), ['fill:plane', 'stroke:line', 'fill:pt']);
});

test('2D line labels are queued and painted after every line and fill', () => {
  const canvas = createMockCanvas({ record: true });
  const renderer = new Scene3DRenderer(canvas);
  const ctx = canvas.getContext();
  ctx.fillText = (text) => canvas.paints.push({ op: 'text', text });
  ctx.measureText = (text) => ({ width: text.length * 6 });

  renderer.render({
    extent: 5,
    plane: { normal: [0, 0, 1], size: 1.4 },
    lines2d: [{ a: 1, b: -1, c: 0, label: 'y = x', colorKey: 'blue' }]
  });

  const labelAt = canvas.paints.findIndex((p) => p.op === 'text' && p.text === 'y = x');
  const lastShape = canvas.paints.map((p) => p.op).lastIndexOf('fill');
  const lastStroke = canvas.paints.map((p) => p.op).lastIndexOf('stroke');
  assert.ok(labelAt >= 0, 'label drawn');
  assert.ok(labelAt > lastShape && labelAt > lastStroke, 'label painted on top of shapes');
});
