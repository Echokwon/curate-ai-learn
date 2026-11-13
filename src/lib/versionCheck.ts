// Vite already gives assets content-hashed URLs, while Cloudflare revalidates HTML.
// Loading the new bundle proves that this page already has the current version.
// Do not reload it again or wipe other apps' caches on the shared kaec.kr origin.

declare const __BUILD_VERSION__: string;

const STORAGE_KEY = "kaec-build-version";

export function initVersionCheck() {
  try {
    localStorage.setItem(STORAGE_KEY, __BUILD_VERSION__);
  } catch {
    // Storage is optional (e.g. in private browsing).
  }
}

export function appendBuildVersion(url: string): string {
  if (!url) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${__BUILD_VERSION__}`;
}
