/** Saved settings and the device's look, used by the landing page and by every course. */

/** A JSON value kept in localStorage, or `fallback` when it is missing or unreadable. */
export function readJson<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

/** The look the device asks for. */
export const systemTheme = (): 'light' | 'dark' => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
