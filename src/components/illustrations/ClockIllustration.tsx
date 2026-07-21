interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function ClockIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration clock-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="100" cy="100" r="68" stroke="currentColor" strokeWidth="1.6" fill="rgba(255,253,248,0.4)" />
      <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle cx="100" cy="100" r="4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M100 48 v10" />
        <path d="M100 142 v10" />
        <path d="M48 100 h10" />
        <path d="M142 100 h10" />
      </g>
      <path className="clock-hour" d="M100 100 L100 72" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path className="clock-minute" d="M100 100 L128 100" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" />
      <path
        className="clock-arc"
        d="M142 72 A58 58 0 0 1 148 100"
        stroke="var(--terracotta)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <path d="M54 148 C70 168 130 168 146 148" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
    </svg>
  )
}
