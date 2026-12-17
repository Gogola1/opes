export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <circle
        cx="20"
        cy="20"
        r="16.4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="90.5 12.6"
        transform="rotate(-25 20 20)"
      />
      <circle cx="20" cy="20" r="3.1" fill="var(--brass)" />
    </svg>
  );
}
