import { useG } from './state';

type L = { n: number; dn?: number; title: string; goal?: string };

/** How a chapter finishes: how far you are, what to do with this chapter, then one large card for the next one. */
export default function ChapterEnd({ lesson, scope, nx, pv }: { lesson: L; scope: L[]; nx?: L; pv?: L }) {
  const g = useG();
  const { D, meta, cur, V } = g;
  const unit = meta.unit || 'Chapter', low = unit.toLowerCase();
  const name = meta.unit ? (lesson.dn ? `${unit} ${lesson.dn}` : 'Course review') : `Chapter ${lesson.dn ?? cur}`;
  const read = scope.filter((l) => V[l.n]).length, r = 22, len = 2 * Math.PI * r;
  const quiz = meta.tabs.includes('Practice') && !!(D.hard[cur]?.length || D.quiz[cur]?.length);
  const tut = !!D.tuts?.some((t) => t.n === cur);
  const toPractice = !nx && meta.tabs.includes('Practice') && g.tabOf(cur) === 'theory';
  return (
    <div className="chend">
      <div className="chend-top">
        <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
          <circle cx="27" cy="27" r={r} />
          <circle cx="27" cy="27" r={r} strokeDasharray={len} strokeDashoffset={len * (1 - read / Math.max(1, scope.length))} />
        </svg>
        <div><b>End of {name}</b><small>{read} of {scope.length} {low}s read</small></div>
      </div>
      {quiz || tut ? (
        <div className="chend-acts">
          {quiz ? <button className="btn" onClick={() => g.goQuiz(cur)}>Take the quiz</button> : null}
          {tut ? <button className="btn ghost" onClick={() => g.openTut(cur)}>Tutorials &amp; Exercises</button> : null}
        </div>) : null}
      {nx ? (
        <button className="chend-next" onClick={() => g.openChapter(nx.n)}>
          <small>Next {low}</small><strong>{nx.title}</strong>{nx.goal ? <span>{nx.goal.replace(/<[^>]+>/g, '')}</span> : null}<i aria-hidden="true">→</i>
        </button>
      ) : toPractice ? (
        <button className="chend-next" onClick={() => g.setTab('practice')}>
          <small>You finished the notes</small><strong>Go to the practice questions</strong><i aria-hidden="true">→</i>
        </button>
      ) : null}
      {pv ? <button className="chend-prev" onClick={() => g.openChapter(pv.n)}>← Previous: {pv.title}</button> : null}
    </div>
  );
}
