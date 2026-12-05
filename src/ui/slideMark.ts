// One highlight per navbar that slides to the chosen item. It only sets CSS variables on the bar
// (drawn by `.slide-mark::before` in course-extra.css), so React's own markup is never touched.
const BARS: [string, string][] = [
  ['.theory-nav', '.theory-item.active, .pq-item.active'],
  ['.sq-list', '[aria-current]'],
  ['.sq-cats', '[aria-selected=true]'],
  ['.sq-mode', '[aria-pressed=true]'],
];

function place(bar: HTMLElement, item: string) {
  const on = bar.querySelector<HTMLElement>(item);
  if (!on?.offsetHeight) { bar.classList.remove('slide-mark', 'slide-go'); return; }
  const b = bar.getBoundingClientRect(), r = on.getBoundingClientRect();
  // the question list's items slide in sideways, so only their height and top are measured
  const full = bar.matches('.sq-list');
  const box = [full ? 0 : r.left - b.left + bar.scrollLeft - bar.clientLeft, r.top - b.top + bar.scrollTop - bar.clientTop, full ? bar.clientWidth : r.width, r.height].map(Math.round);
  const key = box.join();
  if (bar.dataset.mark === key && bar.classList.contains('slide-mark')) return;
  const first = !bar.classList.contains('slide-mark');
  bar.dataset.mark = key;
  ['--mx', '--my', '--mw', '--mh'].forEach((v, i) => bar.style.setProperty(v, box[i] + 'px'));
  bar.classList.add('slide-mark');
  // appear in place the first time, slide from then on
  if (first) requestAnimationFrame(() => bar.classList.add('slide-go'));
}

export function watchSlideMarks() {
  let queued = 0;
  const all = () => { queued = 0; BARS.forEach(([bar, item]) => document.querySelectorAll<HTMLElement>(bar).forEach((el) => place(el, item))); };
  const queue = () => { queued ||= requestAnimationFrame(all); };
  const seen = new MutationObserver(queue);
  seen.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-current', 'aria-selected', 'aria-pressed'] });
  addEventListener('resize', queue);
  document.addEventListener('transitionend', queue);
  document.fonts?.ready.then(queue);
  queue();
  return () => { seen.disconnect(); removeEventListener('resize', queue); document.removeEventListener('transitionend', queue); cancelAnimationFrame(queued); };
}
