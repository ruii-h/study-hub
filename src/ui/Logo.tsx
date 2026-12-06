/** The Vaultline mark (same drawing as public/logo.svg, the browser tab icon): a vault door's dial. */
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#4f46e5" />
      <circle cx="16" cy="16" r="8.4" fill="none" stroke="#fff" strokeWidth="2.8" />
      <path d="M16 4.8v4M16 23.2v4M4.8 16h4M23.2 16h4" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="16" cy="16" r="2.8" fill="#fbbf24" />
    </svg>
  );
}
