/** The Recap mark (same drawing as public/logo.svg, the browser tab icon): going round a topic again. */
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#4f46e5" />
      <path d="M23.8 16a7.8 7.8 0 1 1-2.5-5.7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M23.6 6.6v5.9h-5.9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="2.6" fill="#fbbf24" />
    </svg>
  );
}
