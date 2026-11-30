// Real web addresses in theory text become links (not localhost, not inside code or existing links).
export function linkUrls(h) {
  h = h.replace(/<code>(https?:\/\/(?!localhost|127\.0\.0\.1)[^\s<>"']+)<\/code>/g, (m, u) => '<a class="xurl" href="' + u + '" target="_blank" rel="noopener noreferrer"><code>' + u + '</code></a>');
  return h.replace(/<(code|pre|a|script)\b[\s\S]*?<\/\1>|<div class="t-code[\s\S]*?<\/div><\/div>|<[^>]+>|https?:\/\/[^\s<>"']+/g, (m) => {
    if (m[0] === '<') return m;
    let u = m, tail = '';
    const t = /[.,;:!?)\]]+$/.exec(u);
    if (t) { tail = t[0]; u = u.slice(0, -tail.length); }
    if (/^https?:\/\/(localhost|127\.0\.0\.1)/.test(u) || u.length < 12) return m;
    return '<a class="xurl" href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>' + tail;
  });
}

// Applies fn to the running text only (inline <code> included); code boxes, <pre> and tags are left alone.
export function mapText(h, fn) {
  return h.replace(/<pre\b[\s\S]*?<\/pre>|<div class="t-code[\s\S]*?<\/div><\/div>|<[^>]+>|[^<]+/g, (m) => (m[0] === '<' ? m : fn(m)));
}
