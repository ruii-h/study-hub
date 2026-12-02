/* Behaviour for the multiple-choice cards of Exam Practice (markup comes from tools/algo-ex/mcq.mjs):
   tick options, "Check answer", right/wrong colouring, and a "why" note under every option. Same look as the IS211 quiz. */
const L = 'ABCDEFGHIJKL';
const nums = (s?: string) => (s || '').split(',').filter((x) => x !== '').map(Number);
const same = (a: number[], b: number[]) => a.length === b.length && a.every((x) => b.includes(x));

/** Draws one card from its state (data-sel, data-checked) and from the "show all solutions" switch. */
export function paintMcq(m: HTMLElement, sol: boolean) {
  const A = nums(m.dataset.ans), sel = nums(m.dataset.sel), checked = m.dataset.checked === '1', done = checked || sol;
  m.querySelectorAll<HTMLElement>('.mcq-o').forEach((o, i) => {
    const lab = o.querySelector('label')!, inp = lab.querySelector('input')!, isA = A.includes(i), isS = sel.includes(i);
    lab.className = 'eo ' + (!done && isS ? 'sel ' : '') + (sol ? (isA ? 'right' : '') : checked ? (isA && isS ? 'right' : isS ? 'wrong' : isA ? 'miss' : '') : '');
    inp.checked = sol ? isA : isS; inp.disabled = done;
    const w = o.querySelector<HTMLElement>('.why'); if (w) w.hidden = !done;
  });
  const btn = m.querySelector<HTMLButtonElement>('.mcq-check'); if (btn) { btn.disabled = checked || !sel.length; (btn.parentElement as HTMLElement).hidden = sol; }
  const v = m.querySelector<HTMLElement>('.mcq-verdict'); if (!v) return;
  v.hidden = !done;
  if (!done) return;
  const ok = checked && same(sel, A);
  v.className = 'verdict mcq-verdict ' + (sol || ok ? 'ok' : 'no');
  v.querySelector('.mcq-head')!.innerHTML = `<b>${sol ? 'Solution:' : ok ? '✅ Correct.' : '❌ Not quite.'}</b> Answer: <b>${A.map((i) => L[i]).join(', ')}</b>.`;
  const r = v.querySelector<HTMLElement>('.row'); if (r) r.hidden = sol;
}

/** Matching cards ("match each scenario to ..."): one dropdown per row, one "Check answers" for the card. data-ans = the right option number of each row. */
export function paintMatch(m: HTMLElement, sol: boolean) {
  const A = nums(m.dataset.ans), checked = m.dataset.checked === '1', done = checked || sol;
  const rows = [...m.querySelectorAll<HTMLElement>('.mrow')]; let right = 0, any = false;
  rows.forEach((r, i) => {
    const s = r.querySelector('select')!; if (sol) s.value = String(A[i]);
    const ok = +s.value === A[i]; if (ok) right++; if (s.value) any = true;
    s.disabled = done; r.className = 'mrow ' + (sol ? 'right' : checked ? (ok ? 'right' : 'wrong') : s.value ? 'sel' : '');
    const w = r.querySelector<HTMLElement>('.why'); if (w) w.hidden = !done;
  });
  const btn = m.querySelector<HTMLButtonElement>('.match-check'); if (btn) { btn.disabled = checked || !any; (btn.parentElement as HTMLElement).hidden = sol; }
  const v = m.querySelector<HTMLElement>('.match-verdict'); if (!v) return;
  v.hidden = !done; if (!done) return;
  const all = right === rows.length;
  v.className = 'verdict match-verdict ' + (sol || all ? 'ok' : 'no');
  v.querySelector('.mcq-head')!.innerHTML = sol ? '<b>Solution:</b> every row is filled in.' : `<b>${all ? '✅ All correct.' : '❌ ' + right + ' of ' + rows.length + ' correct.'}</b> ${all ? '' : 'Wrong rows show the right answer.'}`;
  const r = v.querySelector<HTMLElement>('.row'); if (r) r.hidden = sol;
}

/** One listener on the page body handles every card in it. Returns a cleanup function. */
export function wireMcq(root: HTMLElement, isSol: () => boolean, onSave?: (i: number, a: Answer) => void) {
  const save = (el: HTMLElement) => onSave?.(cardsOf(root).indexOf(el), answerOf(el));
  const onInput = (e: Event) => { const t = e.target as HTMLElement; if (t.matches('textarea.myans')) save(t); };
  const onChange = (e: Event) => {
    const sl = (e.target as HTMLElement).closest<HTMLSelectElement>('.mrow select');
    if (sl) { const mm = sl.closest<HTMLElement>('.match')!; paintMatch(mm, isSol()); save(mm); return; }
    const inp = e.target as HTMLInputElement; const m = inp.closest<HTMLElement>('.mcq'); if (!m || !inp.matches('.mcq-o input')) return;
    const i = [...m.querySelectorAll('.mcq-o')].indexOf(inp.closest('.mcq-o')!);
    let sel = nums(m.dataset.sel);
    if (m.dataset.multi === '1') sel = inp.checked ? [...sel, i] : sel.filter((x) => x !== i); else sel = inp.checked ? [i] : [];
    m.dataset.sel = sel.join(','); paintMcq(m, isSol()); save(m);
  };
  const onClick = (e: Event) => {
    const mb = (e.target as HTMLElement).closest<HTMLElement>('.match-check, .match-retry');
    if (mb) { const mm = mb.closest<HTMLElement>('.match')!; if (mb.classList.contains('match-check')) mm.dataset.checked = '1'; else { mm.dataset.checked = ''; mm.querySelectorAll('select').forEach((s) => { s.value = ''; }); } paintMatch(mm, isSol()); save(mm); return; }
    const b = (e.target as HTMLElement).closest<HTMLElement>('.mcq-check, .mcq-retry'); if (!b) return;
    const m = b.closest<HTMLElement>('.mcq')!;
    if (b.classList.contains('mcq-check')) m.dataset.checked = '1'; else { m.dataset.checked = ''; m.dataset.sel = ''; }
    paintMcq(m, isSol()); save(m);
  };
  root.addEventListener('change', onChange); root.addEventListener('click', onClick); root.addEventListener('input', onInput);
  return () => { root.removeEventListener('change', onChange); root.removeEventListener('click', onClick); root.removeEventListener('input', onInput); };
}

export const paintAll = (root: HTMLElement, sol: boolean) => { root.querySelectorAll<HTMLElement>('.mcq').forEach((m) => paintMcq(m, sol)); root.querySelectorAll<HTMLElement>('.match').forEach((m) => paintMatch(m, sol)); };

/** What the reader has done on one card: ticked options (sel), dropdown rows (v), typed text (t). */
export type Answer = { sel?: string; v?: string[]; checked?: boolean; t?: string };
const cardsOf = (root: HTMLElement) => [...root.querySelectorAll<HTMLElement>('.mcq, .match, textarea.myans')];
const answerOf = (el: HTMLElement): Answer => el instanceof HTMLTextAreaElement ? { t: el.value }
  : el.classList.contains('match') ? { v: [...el.querySelectorAll('select')].map((s) => s.value), checked: el.dataset.checked === '1' }
  : { sel: el.dataset.sel || '', checked: el.dataset.checked === '1' };

/** Written questions ("Show answer" cards) get a box to type your own answer before opening the model one. */
export function addAnswerBoxes(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('.exr').forEach((card) => {
    const model = card.querySelector(':scope > details.model');
    if (!model || card.querySelector('textarea, .mcq, .match')) return;
    const box = document.createElement('textarea');
    box.className = 'myans'; box.rows = 3; box.spellcheck = false; box.autocapitalize = 'off';
    box.placeholder = 'Type your answer, then compare'; box.setAttribute('aria-label', 'Your answer');
    card.insertBefore(box, model);
  });
}

/** Puts the saved answers back on the page (call before paintAll). */
export function restoreAnswers(root: HTMLElement, saved: Record<number, Answer> = {}) {
  cardsOf(root).forEach((el, i) => {
    const a = saved[i] || {};
    if (el instanceof HTMLTextAreaElement) { if (el.value !== (a.t || '')) el.value = a.t || ''; return; }
    el.dataset.checked = a.checked ? '1' : '';
    if (el.classList.contains('match')) el.querySelectorAll('select').forEach((s, k) => { s.value = a.v?.[k] || ''; });
    else el.dataset.sel = a.sel || '';
  });
}
