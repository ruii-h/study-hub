/** Small HTML string helpers shared by everything that builds or reads markup. */

/** Text made safe to put into HTML (also inside attributes). */
export const esc = (s: unknown): string => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

/** The words of a piece of HTML: tags removed, the common entities turned back into characters. */
export const htmlText = (h: string): string => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").trim();
