export const LOADER_SESSION_KEY = 'fyrnetic:has-loaded';

/** Dispatched on `window` once the boot loader overlay has cleared (or was skipped). */
export const LOADER_DONE_EVENT = 'fyrnetic:loaded';

export function isLoaderDone() {
  if (typeof window === 'undefined') return true;
  return sessionStorage.getItem(LOADER_SESSION_KEY) === '1';
}
