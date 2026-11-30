import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { html as hl } from '../../course/highlight-web';
import { bundle, phSub } from './play';

/** [label, real page width in px (0 = fill the pane), icon]: the page is laid out at that width, so @media and Bootstrap breakpoints fire exactly as on that device */
const WIDTHS: [string, number, string][] = [['Phone', 375, '📱'], ['Tablet', 768, '📲'], ['Desktop', 0, '🖥️']];

/** Turns a page from the archive into something an iframe can run on its own: linked .css/.js files are taken from the same question, Bootstrap comes from the offline bundle. */
async function resolve(src: string, files: Record<string, string>): Promise<string> {
  let c = src.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi, (m, h: string) => {
    if (/bootstrap/i.test(h)) return '{{BS}}';
    const f = files[h.split('/').pop()!.split('?')[0]];
    return f !== undefined && /\.css$/i.test(h) ? '<style>' + f + '</style>' : m;
  });
  c = c.replace(/<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (m, h: string) => {
    if (/bootstrap/i.test(h)) return '';
    const f = files[h.split('/').pop()!.split('?')[0]];
    return f !== undefined ? '<script>' + f + '<\/script>' : m;
  });
  if (c.includes('{{BS}}')) { const b = await bundle(); let first = true; c = c.replace(/\{\{BS\}\}/g, () => { if (!first) return ''; first = false; return b; }); }
  else if (/\bclass=["'][^"']*\b(container|row|col-|btn|navbar|card|carousel|collapse)/.test(c) && /bootstrap/i.test(src)) c = (await bundle()) + c;
  return phSub(c);
}

/** Editable source + live preview for one archive page. */
function PlayPanel({ code: orig, files }: { code: string; files: Record<string, string> }) {
  const [code, setCode] = useState(orig);
  const [wi, setWi] = useState(2);
  const [zoom, setZoom] = useState(1);
  const [busy, setBusy] = useState(true);
  const wrap = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), pre = useRef<HTMLPreElement>(null), ta = useRef<HTMLTextAreaElement>(null);
  const seq = useRef(0);

  const run = useCallback(async (src: string) => {
    const my = ++seq.current; setBusy(true);
    const c = await resolve(src, files);
    if (my !== seq.current || !box.current) return;
    const b = box.current, f = document.createElement('iframe');
    f.className = 'pg-fr'; f.title = 'Live preview'; f.setAttribute('sandbox', 'allow-scripts allow-modals'); f.style.opacity = '0';
    f.onload = () => { if (my !== seq.current) { f.remove(); return; } f.style.opacity = '1'; setBusy(false); setTimeout(() => b.querySelectorAll('iframe').forEach((o) => { if (o !== f) o.remove(); }), 200); };
    f.srcdoc = c; b.appendChild(f);
  }, [files]);

  useEffect(() => { const t = setTimeout(() => run(code), code === orig ? 0 : 500); return () => clearTimeout(t); }, [code]); // eslint-disable-line
  useEffect(() => {
    const w = wrap.current; if (!w) return;
    const fit = () => setZoom(WIDTHS[wi][1] ? Math.min(1, (w.clientWidth - 2) / WIDTHS[wi][1]) : 1);
    fit(); const ro = new ResizeObserver(fit); ro.observe(w); return () => ro.disconnect();
  }, [wi]);
  const marked = useMemo(() => hl(code) + '\n', [code]);
  const sync = () => { if (pre.current && ta.current) { pre.current.scrollTop = ta.current.scrollTop; pre.current.scrollLeft = ta.current.scrollLeft; } };
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    if (e.key === 'Tab') { e.preventDefault(); el.setRangeText('  ', el.selectionStart, el.selectionEnd, 'end'); setCode(el.value); }
  };
  const modified = code !== orig;
  return (
    <div className="runpanel">
      <div className="pg-bar">
        <button className="btn ghost" disabled={!modified} onClick={() => setCode(orig)}>↺ Reset</button>
        <span className={`pg-state ${busy ? 'on' : ''}`} aria-live="polite">{busy ? 'Updating…' : modified ? 'Edited' : 'Original'}</span>
        <span className="pg-sp" />
        <div className="pg-seg" role="group" aria-label="Preview width">{WIDTHS.map(([n, w, ico], i) => <button key={n} className={wi === i ? 'on' : ''} aria-pressed={wi === i} onClick={() => setWi(i)}>{ico} {n}{w ? <small> {w}</small> : null}</button>)}</div>
      </div>
      <div className="pg-split">
        <div className="pg-edwrap" aria-label="Code editor">
          <pre ref={pre} className="pg-hl" aria-hidden="true" dangerouslySetInnerHTML={{ __html: marked }} />
          <textarea ref={ta} className="pg-ta" value={code} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-label="Editable source code" onChange={(e) => setCode(e.target.value)} onScroll={sync} onKeyDown={onKey} />
        </div>
        <div className="pg-pvwrap" ref={wrap}><div className="pg-pvbox" ref={box} style={WIDTHS[wi][1] ? { width: WIDTHS[wi][1], flex: 'none', maxWidth: 'none', height: (100 / zoom) + '%', zoom } : { width: '100%' }} /></div>
      </div>
    </div>
  );
}

const isPage = (fp: string, src: string) => /\.html?$/i.test(fp) && /<(!doctype|html|body|div|h[1-6]|p|ul|table|form|nav|button)\b/i.test(src);

/** Adds a "x. */
export function mountRun(root: HTMLElement, chapter: string): () => void {
  const roots: Root[] = [];
  if (!/^Week [123]\b/.test(chapter)) return () => {};
  const boxes = [...root.querySelectorAll<HTMLElement>('.t-code.filecode')];
  const text = (b: HTMLElement) => (b.querySelector('.t-code-body') as HTMLElement | null)?.textContent?.replace(/\r/g, '') ?? '';
  const fpOf = (b: HTMLElement) => b.querySelector('.fp')?.textContent?.trim() ?? '';
  const filesFor = (b: HTMLElement) => {
    const sec = b.closest('.t-section') || root, m: Record<string, string> = {};
    sec.querySelectorAll<HTMLElement>('.t-code.filecode').forEach((x) => { const p = fpOf(x); if (p) m[p.split('/').pop()!] = text(x); });
    return m;
  };
  for (const b of boxes) {
    const fp = fpOf(b), src = text(b);
    if (!isPage(fp, src) || b.nextElementSibling?.classList.contains('runhost')) continue;
    const host = document.createElement('div'); host.className = 'runhost';
    const btn = document.createElement('button'); btn.className = 'runbtn'; btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.innerHTML = '<span>▶</span> Run & edit this page';
    // the slot is a 0fr/1fr grid row so the panel eases open and shut; the inner box clips it
    const slot = document.createElement('div'); slot.className = 'runslot'; slot.inert = true;
    const inner = document.createElement('div'); inner.className = 'runinner'; slot.append(inner);
    host.append(btn, slot); b.after(host);
    let r: Root | null = null;
    btn.onclick = () => {
      const open = !slot.classList.contains('open');
      slot.classList.toggle('open', open); slot.inert = !open; btn.setAttribute('aria-expanded', String(open)); btn.classList.toggle('on', open);
      btn.innerHTML = open ? '<span>✕</span> Close preview' : '<span>▶</span> Run & edit this page';
      if (open && !r) { r = createRoot(inner); roots.push(r); r.render(<PlayPanel code={src} files={filesFor(b)} />); }
    };
  }
  return () => { const rs = roots.splice(0); setTimeout(() => rs.forEach((r) => r.unmount())); };
}
