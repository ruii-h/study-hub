/** Saved settings and the device's look, used by the landing page and by every course. */

/** A JSON value kept in localStorage, or `fallback` when it is missing or unreadable. */
export function readJson<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}

/** The look the device asks for. */
export const systemTheme = (): 'light' | 'dark' => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

/** The look chosen by the user, shared by the landing page and every course. */
export const THEME_KEY = 'studyhub_theme';
export function savedTheme(): 'light' | 'dark' | null {
  try { const t = localStorage.getItem(THEME_KEY); return t === 'light' || t === 'dark' ? t : null; } catch { return null; }
}
export function saveTheme(t: 'light' | 'dark') { try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ } }
