/** The IS Index mark (same drawing as public/logo.svg, the browser tab icon): an open book. */
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#0f766e" />
      <path d="M16 10C13.4 8.3 10 8 7 8.8v13.6c3-.8 6.4-.5 9 1.1 2.6-1.6 6-1.9 9-1.1V8.8C22 8 18.6 8.3 16 10z" fill="#fff" />
      <path d="M16 10v13.5" stroke="#0f766e" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9.6 12.6c1.7-.3 3.3-.1 4.6.5M9.6 15.6c1.7-.3 3.3-.1 4.6.5M22.4 12.6c-1.7-.3-3.3-.1-4.6.5M22.4 15.6c-1.7-.3-3.3-.1-4.6.5" stroke="#0f766e" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
  );
}
