import { useId } from 'react';

/** The IS Index mark (same drawing as public/logo.svg, the browser tab icon): a computer on a dark tile. */
export default function Logo({ size = 32 }: { size?: number }) {
  const id = useId().replace(/:/g, '');
  const t = `t${id}`, p = `p${id}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={t} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#243049" /><stop offset="1" stopColor="#0f1522" /></linearGradient>
        <linearGradient id={p} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a5d0ff" /><stop offset="1" stopColor="#58a6ff" /></linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${t})`} />
      <rect x=".5" y=".5" width="31" height="31" rx="7.5" fill="none" stroke="#58a6ff" strokeOpacity=".28" />
      <rect x="5.5" y="6.5" width="21" height="15" rx="2.6" fill={`url(#${p})`} />
      <rect x="7.6" y="8.6" width="16.8" height="10.8" rx="1.2" fill="#0f1522" />
      <path d="M10.6 11.6l2.8 2.3-2.8 2.3" stroke="#a5d0ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M15.2 16.4h4.6" stroke="#58a6ff" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14.4 21.5h3.2l.6 2.6h-4.4z" fill="#58a6ff" opacity=".85" />
      <rect x="10.5" y="23.7" width="11" height="1.8" rx=".9" fill={`url(#${p})`} />
    </svg>
  );
}
