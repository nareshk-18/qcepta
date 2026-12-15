import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyConic, conicEccentricity } from '../core/scene3d.js';

test('classifyConic and conicEccentricity classify Circle, Ellipse, Parabola, Hyperbola', () => {
  assert.equal(classifyConic(0, 45), 'circle');
  assert.equal(conicEccentricity(0, 45), 0);

  assert.equal(classifyConic(25, 45), 'ellipse');
  const eEllipse = conicEccentricity(25, 45);
  assert.ok(eEllipse > 0 && eEllipse < 1);

  assert.equal(classifyConic(45, 45), 'parabola');
  assert.ok(Math.abs(conicEccentricity(45, 45) - 1) < 1e-6);

  assert.equal(classifyConic(70, 45), 'hyperbola');
  assert.ok(conicEccentricity(70, 45) > 1);
});
