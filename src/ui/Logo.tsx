import { useId } from 'react';

/** The IS Index mark (same drawing as public/logo.svg, the browser tab icon): an open book on a dark tile. */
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
      <path d="M15 10C12.6 8.5 9.6 8.2 6.6 9v13.4c3-.8 6-.5 8.4 1z" fill={`url(#${p})`} />
      <path d="M17 10c2.4-1.5 5.4-1.8 8.4-1v13.4c-3-.8-6-.5-8.4 1z" fill={`url(#${p})`} opacity=".8" />
      <path d="M9.2 12.8c1.4-.2 2.9 0 4.1.5M9.2 16c1.4-.2 2.9 0 4.1.5M22.8 12.8c-1.4-.2-2.9 0-4.1.5M22.8 16c-1.4-.2-2.9 0-4.1.5" stroke="#0f1522" strokeOpacity=".35" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}
