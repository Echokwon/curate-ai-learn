// Build version cache invalidation
// On each deploy, BUILD_VERSION changes. If the stored version differs
// from the running version, we clear caches and force a hard reload so
// users never get stuck on stale assets.

declare const __BUILD_VERSION__: string;

const STORAGE_KEY = "kaec-build-version";
const RELOAD_FLAG = "kaec-build-reloaded";

export function initVersionCheck() {
  try {
    const current = __BUILD_VERSION__;
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(STORAGE_KEY, current);
      return;
    }

    if (stored !== current) {
      localStorage.setItem(STORAGE_KEY, current);

      // Avoid infinite reload loops
      if (sessionStorage.getItem(RELOAD_FLAG) === current) return;
      sessionStorage.setItem(RELOAD_FLAG, current);

      // Clear Cache Storage (covers any past service worker installs)
      if ("caches" in window) {
        caches.keys().then((keys) => {
          keys.forEach((k) => caches.delete(k));
        });
      }

      // Unregister any leftover service workers
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => regs.forEach((r) => r.unregister()))
          .catch(() => {});
      }

      // Hard reload to fetch fresh index.html and assets
      window.location.reload();
    }
  } catch {
    // localStorage may be unavailable (private mode, etc.) — fail silently
  }
}

export function appendBuildVersion(url: string): string {
  if (!url) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${__BUILD_VERSION__}`;
}
