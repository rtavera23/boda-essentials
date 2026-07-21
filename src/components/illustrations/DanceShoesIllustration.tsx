interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function DanceShoesIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration shoes-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 220 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g className="shoe shoe--left">
        <path
          d="M28 98 C48 78 88 72 118 86 C132 94 138 108 126 118 C106 132 62 128 40 116 C28 108 22 102 28 98Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(200,118,85,0.12)"
        />
        <path d="M46 108 C68 98 96 100 118 110" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M58 92 C70 86 86 86 98 92" stroke="var(--gold)" strokeWidth="1.1" />
      </g>
      <g className="shoe shoe--right">
        <path
          d="M92 78 C118 58 162 54 192 72 C204 80 206 96 192 106 C168 120 124 118 100 104 C88 96 84 84 92 78Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="rgba(24,54,47,0.08)"
        />
        <path d="M118 90 C140 80 166 82 186 94" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M128 74 C142 66 160 66 174 74" stroke="var(--gold)" strokeWidth="1.1" />
      </g>
      <path className="shoe-note" d="M176 36 c4-10 12-10 12 0 c0 8-12 14-12 20" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" />
      <circle className="shoe-note" cx="188" cy="36" r="3.5" fill="var(--gold)" />
    </svg>
  )
}
