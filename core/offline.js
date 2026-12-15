/**
 * Register the site-wide service worker (sw.js at the site root) for offline use.
 * Silently skipped where unsupported (file://, older browsers, Node tests).
 */
export function registerOffline() {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  if (typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) return;
  const swUrl = new URL('../sw.js', import.meta.url);
  const hadController = Boolean(navigator.serviceWorker.controller);
  let reloaded = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(swUrl, { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {
        // Offline caching is a progressive enhancement; ignore failures.
      });
  });
}
