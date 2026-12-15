import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveStepLayers } from '../core/steps.js';

test('resolveStepLayers merges step.layers up to revealedSteps and preserves base defaults otherwise', () => {
  const q = {
    toggles: [
      { id: 'tri', label: 'Triangle', default: true },
      { id: 'radii', label: 'Radii', default: true }
    ],
    steps: [
      { title: 'S1', body: '...', layers: { radii: false } },
      { title: 'S2', body: '...', layers: { radii: true } }
    ]
  };
  const base = { tri: true, radii: true };

  assert.deepEqual(resolveStepLayers(q, 1, base), { tri: true, radii: false });
  assert.deepEqual(resolveStepLayers(q, 2, base), { tri: true, radii: true });
  // Practice mode (0 revealed steps) keeps base or step 1? Keeps base if 0
  assert.deepEqual(resolveStepLayers(q, 0, base), { tri: true, radii: true });
});
