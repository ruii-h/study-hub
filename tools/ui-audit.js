/* Paste into the browser console (or javascript_tool) on a course page. Walks tabs and nav items, reports layout problems.
   Usage: await __audit.run({tab:'theory', max:200}) -> list of {where, kind, el, info}. */
(() => {
  const sig = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; const c = (el.className && el.className.baseVal === undefined ? String(el.className) : '').trim().split(/\s+/).filter(Boolean).slice(0, 3); if (c.length) s += '.' + c.join('.'); return s; };
  const vis = (el) => { const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0; };
  const scroller = (el, stop) => { for (let p = el.parentElement; p && p !== stop; p = p.parentElement) { const o = getComputedStyle(p); if (/(auto|scroll)/.test(o.overflowX) && p.scrollWidth > p.clientWidth) return p; } return null; };
  const check = (where) => {
    const out = []; const add = (kind, el, info) => out.push({ where, kind, el: sig(el), info: info || '' });
    const root = document.querySelector('#content'); if (!root) return out;
    const iw = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > iw + 1) add('PAGE-HSCROLL', document.documentElement, document.documentElement.scrollWidth + '>' + iw);
    const rr = root.getBoundingClientRect();
    const all = root.querySelectorAll('*'); let n = 0;
    for (const el of all) {
      if (!vis(el) || el.closest('.sr-only,.sr,.sk,.sk-sec,.sk-box,.pg-sk')) continue; if (++n > 6000) break;
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (el.closest('pre,.mermaid,svg,.katex,.swim,.demo-slot,canvas,.tablist,.pbar')) { /* own scroll area */ if (r.width > iw + 2 && !scroller(el, root)) add('WIDE-NOSCROLL', el, Math.round(r.width)); continue; }
      if ((r.right > iw + 1 || r.left < -1) && !scroller(el, root)) add('OFFSCREEN', el, Math.round(r.left) + '..' + Math.round(r.right));
      else if (r.right > rr.right + 2 && !scroller(el, root) && r.left < rr.right) add('PAST-CONTENT', el, Math.round(r.right - rr.right) + 'px');
      const txt = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 1);
      if (txt) {
        const fs = parseFloat(cs.fontSize); if (fs < 11.4) add('TINY-FONT', el, fs + 'px');
        if (/(hidden|clip)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== 'ellipsis') add('CLIPPED', el, el.scrollWidth + '>' + el.clientWidth);
        if (r.width < 64 && el.textContent.trim().length > 14 && cs.display !== 'inline') add('SQUEEZED', el, Math.round(r.width) + 'px "' + el.textContent.trim().slice(0, 24) + '"');
        if (cs.overflowWrap === 'normal' && el.scrollWidth > el.clientWidth + 2 && /visible/.test(cs.overflowX) && el.clientWidth > 0 && !/inline/.test(cs.display)) add('TEXT-SPILL', el, el.scrollWidth + '>' + el.clientWidth);
      }
      if (['TABLE'].includes(el.tagName) && r.width > rr.width + 2 && !scroller(el, root)) add('TABLE-WIDE', el, Math.round(r.width));
      if (el.matches('button,a.btn,.btn,summary,.tab,.theory-item,.sri') && iw < 700 && r.height < 32 && r.width > 8) add('SMALL-TAP', el, Math.round(r.width) + 'x' + Math.round(r.height));
      // empty visible box with chrome
      if (!el.children.length && !el.textContent.trim() && !/^(IMG|INPUT|SVG|CANVAS|HR|BR|I|SPAN|TEXTAREA|PATH|B)$/i.test(el.tagName) && r.height > 18 && r.width > 30 && (parseFloat(cs.borderTopWidth) > 0 || cs.backgroundColor !== 'rgba(0, 0, 0, 0)') && !el.matches('.pb,#pbar i,[class*=sk]')) add('EMPTY-BOX', el, Math.round(r.width) + 'x' + Math.round(r.height));
    }
    // big vertical gaps between siblings in content
    for (const el of root.querySelectorAll('.pane > *, .lesson > *, .theory-content > *, .sec > *')) {
      const nx = el.nextElementSibling; if (!nx || !vis(el) || !vis(nx)) continue;
      const gap = nx.getBoundingClientRect().top - el.getBoundingClientRect().bottom;
      if (gap > 90) add('BIG-GAP', el, Math.round(gap) + 'px before ' + sig(nx));
    }
    // grid/flex rows with unfilled width
    for (const el of root.querySelectorAll('.grid2,.grid3,.cards,.bp-grid,[class*=grid]')) {
      if (!vis(el)) continue; const cs = getComputedStyle(el); if (!/grid/.test(cs.display)) continue;
      const kids = [...el.children].filter(vis); if (kids.length < 2) continue;
      const maxR = Math.max(...kids.map((k) => k.getBoundingClientRect().right)); const er = el.getBoundingClientRect();
      if (er.right - maxR > 40 && kids.length > 1) add('GRID-UNFILLED', el, Math.round(er.right - maxR) + 'px free right');
    }
    return out;
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = async ({ tab, max = 400, delay = 600 } = {}) => {
    const res = [];
    const tabs = [...document.querySelectorAll('.tab')].map((t) => t.dataset.t);
    const list = tab ? [tab] : tabs;
    for (const t of list) {
      document.querySelector(`.tab[data-t="${t}"]`)?.click(); await wait(delay + 200);
      const items = () => [...document.querySelectorAll('#mnav button, #mnav a')].filter((b) => !b.matches('.theory-group-title'));
      const count = items().length; res.push(...check(`${t}`));
      for (let i = 0; i < Math.min(count, max); i++) {
        const b = items()[i]; if (!b) break; const label = (b.textContent || '').trim().slice(0, 28);
        b.click(); await wait(delay); res.push(...check(`${t}/${i}:${label}`));
        if (document.querySelector(`.tab[data-t="${t}"]`)?.classList.contains('active') === false) { document.querySelector(`.tab[data-t="${t}"]`)?.click(); await wait(delay); }
      }
    }
    // inner navs (practice / tutorials / mock exams)
    for (const t of list) {
      document.querySelector(`.tab[data-t="${t}"]`)?.click(); await wait(delay + 200);
      const inner = () => [...document.querySelectorAll('#content .pq-item, #content .theory-item, #content .t-nav-btn')];
      const cnt = inner().length;
      for (let i = 0; i < Math.min(cnt, max); i++) { const b = inner()[i]; if (!b) break; const label = (b.textContent || '').trim().slice(0, 28); b.click(); await wait(delay); res.push(...check(`${t}~${i}:${label}`)); }
    }
    // aggregate: key = kind|el -> where[]
    const agg = {}; for (const f of res) { const k = f.kind + ' | ' + f.el; (agg[k] ||= { kind: f.kind, el: f.el, n: 0, ex: [] }); agg[k].n++; if (agg[k].ex.length < 3) agg[k].ex.push(f.where + ' ' + f.info); }
    return Object.values(agg).sort((a, b) => b.n - a.n);
  };
  window.__audit = { check, run };
  window.__go = async (course) => { location.hash = '#/' + course; await wait(2500); return [...document.querySelectorAll('.tab')].map((t) => t.dataset.t); };
})();
