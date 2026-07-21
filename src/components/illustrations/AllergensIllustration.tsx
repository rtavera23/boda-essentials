interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function AllergensIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration allergens-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="110" cy="118" rx="72" ry="52" stroke="currentColor" strokeWidth="1.5" fill="rgba(255,253,248,0.35)" />
      <ellipse cx="110" cy="118" rx="54" ry="36" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
      <circle className="allergen-focus" cx="110" cy="118" r="18" stroke="var(--gold)" strokeWidth="1.2" fill="rgba(180,137,67,0.12)" />
      <path d="M102 118 h16 M110 110 v16" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" />
      <g className="allergen-label allergen-label--1">
        <rect x="28" y="42" width="52" height="22" rx="11" fill="var(--surface)" stroke="currentColor" strokeWidth="1" />
        <circle cx="42" cy="53" r="4" fill="var(--terracotta)" />
        <path d="M52 53 h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <g className="allergen-label allergen-label--2">
        <rect x="148" y="36" width="48" height="22" rx="11" fill="var(--surface)" stroke="currentColor" strokeWidth="1" />
        <circle cx="162" cy="47" r="4" fill="var(--gold)" />
        <path d="M172 47 h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <g className="allergen-label allergen-label--3">
        <rect x="156" y="142" width="46" height="22" rx="11" fill="var(--surface)" stroke="currentColor" strokeWidth="1" />
        <circle cx="170" cy="153" r="4" fill="var(--green)" />
        <path d="M180 153 h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
