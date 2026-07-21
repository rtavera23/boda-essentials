interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function FanIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration fan-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <g className="fan-pivot">
        <g className="fan-blade fan-blade--left">
          <path
            d="M100 168 C62 138 48 92 58 48 C78 58 92 98 100 168Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="rgba(180,137,67,0.08)"
          />
          <path d="M78 72 C86 96 94 128 100 160" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </g>
        <g className="fan-blade fan-blade--center">
          <path
            d="M100 168 C84 118 84 68 100 28 C116 68 116 118 100 168Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="rgba(200,118,85,0.1)"
          />
          <path d="M100 42 C100 84 100 124 100 160" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </g>
        <g className="fan-blade fan-blade--right">
          <path
            d="M100 168 C138 138 152 92 142 48 C122 58 108 98 100 168Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="rgba(24,54,47,0.06)"
          />
          <path d="M122 72 C114 96 106 128 100 160" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </g>
        <circle cx="100" cy="168" r="5.5" fill="currentColor" opacity="0.85" />
        <circle cx="100" cy="168" r="2.2" fill="#FFFDF8" />
      </g>
    </svg>
  )
}
