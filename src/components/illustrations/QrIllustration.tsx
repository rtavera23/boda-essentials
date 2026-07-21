interface IllustrationProps {
  className?: string
  animated?: boolean
}

/** Decorative QR-like pattern — intentionally non-scannable. */
export function QrIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration qr-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="qr-illus-title"
    >
      <title id="qr-illus-title">Ilustración decorativa de código QR</title>
      <rect x="8" y="8" width="104" height="104" rx="10" stroke="currentColor" strokeWidth="1.4" fill="rgba(255,253,248,0.4)" />
      <rect x="18" y="18" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="24" y="24" width="16" height="16" rx="2" fill="currentColor" className="qr-dot" />
      <rect x="74" y="18" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="80" y="24" width="16" height="16" rx="2" fill="currentColor" className="qr-dot" />
      <rect x="18" y="74" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="24" y="80" width="16" height="16" rx="2" fill="currentColor" className="qr-dot" />
      <rect className="qr-cell" x="56" y="22" width="8" height="8" fill="currentColor" opacity="0.85" />
      <rect className="qr-cell" x="68" y="34" width="8" height="8" fill="currentColor" opacity="0.7" />
      <rect className="qr-cell" x="56" y="46" width="8" height="8" fill="currentColor" opacity="0.8" />
      <rect className="qr-cell" x="80" y="56" width="8" height="8" fill="currentColor" opacity="0.65" />
      <rect className="qr-cell" x="92" y="68" width="8" height="8" fill="currentColor" opacity="0.75" />
      <rect className="qr-cell" x="56" y="68" width="8" height="8" fill="currentColor" opacity="0.7" />
      <rect className="qr-cell" x="68" y="80" width="8" height="8" fill="currentColor" opacity="0.8" />
      <rect className="qr-cell" x="56" y="92" width="8" height="8" fill="currentColor" opacity="0.65" />
      <rect className="qr-cell" x="36" y="56" width="8" height="8" fill="currentColor" opacity="0.7" />
      <line className="qr-scan" x1="14" y1="20" x2="106" y2="20" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
