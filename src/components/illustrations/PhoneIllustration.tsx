interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function PhoneIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration phone-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 160 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="38" y="18" width="84" height="184" rx="18" stroke="currentColor" strokeWidth="1.6" fill="rgba(255,253,248,0.45)" />
      <rect className="phone-screen" x="48" y="38" width="64" height="140" rx="6" fill="rgba(24,54,47,0.08)" stroke="currentColor" strokeWidth="1" />
      <rect x="68" y="26" width="24" height="6" rx="3" fill="currentColor" opacity="0.35" />
      <circle cx="80" cy="188" r="6" stroke="currentColor" strokeWidth="1.2" />
      <g className="battery">
        <rect x="58" y="54" width="44" height="20" rx="4" stroke="currentColor" strokeWidth="1.3" />
        <rect x="102" y="60" width="4" height="8" rx="1" fill="currentColor" />
        <rect className="battery-fill" x="62" y="58" width="12" height="12" rx="2" fill="var(--gold)" />
      </g>
      <path className="phone-glow" d="M58 96 h44" stroke="var(--gold-soft)" strokeWidth="8" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
}
