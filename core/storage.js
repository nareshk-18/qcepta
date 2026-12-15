/**
 * Safe localStorage helpers: never throw when storage is blocked
 * (privacy modes, sandboxed iframes) or holds corrupted values.
 */
function getStore() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function safeGet(key) {
  try {
    return getStore()?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

export function safeSet(key, value) {
  try {
    getStore()?.setItem(key, value);
  } catch {
    // Storage full or blocked: progress simply isn't persisted.
  }
}

/** Read a JSON array from storage, returning [] for missing, corrupt, or non-array values. */
export function readIdList(key) {
  const raw = safeGet(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
