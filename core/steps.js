/**
 * Compute active layer visibility for a question at a given revealedSteps count.
 * Merges any `step.layers` overrides from Step 1 up to `revealedSteps` onto `baseLayers`.
 */
export function resolveStepLayers(q, revealedSteps, baseLayers) {
  const next = { ...baseLayers };
  const steps = q?.steps || [];
  const limit = Math.min(revealedSteps, steps.length);
  for (let i = 0; i < limit; i++) {
    if (steps[i]?.layers) {
      Object.assign(next, steps[i].layers);
    }
  }
  return next;
}
