/**
 * Parse a numeric or simple fraction string (e.g. "4/3", "60°", "1.333") into a finite number.
 */
export function parseNumericAnswer(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : NaN;
  const cleaned = String(raw || '').trim().replace(/°/g, '').replace(/\s+/g, '');
  if (!cleaned) return NaN;
  if (cleaned.includes('/')) {
    const parts = cleaned.split('/');
    if (parts.length !== 2) return NaN;
    const num = Number(parts[0]);
    const den = Number(parts[1]);
    if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return NaN;
    return num / den;
  }
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : NaN;
}

/**
 * Evaluate a user's answer against a question's quiz definition.
 */
export function checkQuizAnswer(quiz, userInput) {
  if (!quiz) return false;
  if (quiz.type === 'mcq') {
    const idx = Number(userInput);
    return Number.isInteger(idx) && idx === quiz.correct;
  }
  const val = parseNumericAnswer(userInput);
  if (!Number.isFinite(val)) return false;
  const tol = quiz.tolerance ?? 0.02;
  return Math.abs(val - quiz.correct) <= tol;
}

/**
 * Resolve the quiz that applies to the values currently shown.
 * A sandbox may return `quiz` in its overrides:
 *   - omitted:  the base quiz still applies unchanged
 *   - null:     the base quiz no longer applies to these values
 *   - object:   fields merged over the base quiz (e.g. a new `correct`)
 */
export function resolveQuiz(baseQuiz, overrides) {
  if (!baseQuiz) return null;
  if (!overrides || !Object.prototype.hasOwnProperty.call(overrides, 'quiz')) return baseQuiz;
  return overrides.quiz ? { ...baseQuiz, ...overrides.quiz } : null;
}
