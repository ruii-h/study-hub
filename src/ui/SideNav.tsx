import { titleCase } from './names';

/** The side list used by every tab of every course (the ☰ drawer on phones). Do not hand-write theory-item markup. */
export function SideHeader({ children }: { children: string }) {
  return <div className="theory-nav-header">{titleCase(children)}</div>;
}

export function SideGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="theory-group"><div className="theory-group-title static">{titleCase(title)}</div>{children}</div>;
}

export function SideItem({ ico, num = '', title, on, onClick, badge, raw }: { ico?: string; num?: string | number; title: string; on: boolean; onClick: () => void; badge?: React.ReactNode; raw?: boolean /* a sentence, not a name: keep its casing */ }) {
  return (
    <button className={`theory-item ${on ? 'active' : ''}`} aria-current={on ? 'true' : undefined} onClick={onClick}>
      <span className="theory-item-icon" aria-hidden="true">{ico}</span><span className="tn">{num}</span><span className="tt" dangerouslySetInnerHTML={{ __html: raw ? title : titleCase(title) }} />{badge}
    </button>
  );
}

/** The desktop column that holds the side list next to a page. */
export function SideColumn({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="theory-nav" id="nav" tabIndex={0} aria-label={label}>{children}</div>;
}
