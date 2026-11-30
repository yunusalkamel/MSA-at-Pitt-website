export function readLocal(key: string): string | null {
  try { return window.localStorage.getItem(key); }
  catch { return null; }
}

export function writeLocal(key: string, value: string): void {
  try { window.localStorage.setItem(key, value); }
  catch { /* The current page can keep using in-memory state. */ }
}
