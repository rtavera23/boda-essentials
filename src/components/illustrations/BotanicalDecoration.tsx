interface BotanicalDecorationProps {
  className?: string
  variant?: 'sprig' | 'corner' | 'wreath'
  animated?: boolean
}

export function BotanicalDecoration({
  className,
  variant = 'sprig',
  animated = true,
}: BotanicalDecorationProps) {
  if (variant === 'corner') {
    return (
      <svg
        className={`illustration botanical botanical--corner${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <path className="botanical-stem" d="M18 18 C34 42 48 70 58 102" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path className="botanical-leaf" d="M28 36 C46 30 58 42 52 56 C40 54 28 46 28 36Z" fill="rgba(24,54,47,0.12)" stroke="currentColor" strokeWidth="1" />
        <path className="botanical-leaf" d="M40 62 C58 58 68 72 60 84 C48 80 38 72 40 62Z" fill="rgba(180,137,67,0.14)" stroke="currentColor" strokeWidth="1" />
        <path className="botanical-leaf" d="M48 88 C64 90 70 104 58 110 C50 100 44 94 48 88Z" fill="rgba(200,118,85,0.12)" stroke="currentColor" strokeWidth="1" />
      </svg>
    )
  }

  if (variant === 'wreath') {
    return (
      <svg
        className={`illustration botanical botanical--wreath${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1" opacity="0.25" strokeDasharray="3 8" />
        <g className="botanical-orbit">
          <path d="M120 36 C132 48 136 62 128 74 C116 68 110 52 120 36Z" fill="rgba(24,54,47,0.12)" stroke="currentColor" strokeWidth="1" />
          <path d="M184 72 C188 90 178 104 162 108 C166 92 176 80 184 72Z" fill="rgba(180,137,67,0.14)" stroke="currentColor" strokeWidth="1" />
          <path d="M188 148 C174 160 156 160 146 148 C162 144 178 140 188 148Z" fill="rgba(200,118,85,0.12)" stroke="currentColor" strokeWidth="1" />
          <path d="M120 204 C108 192 104 178 112 166 C124 172 130 188 120 204Z" fill="rgba(24,54,47,0.12)" stroke="currentColor" strokeWidth="1" />
          <path d="M56 168 C44 152 48 134 62 128 C64 146 62 160 56 168Z" fill="rgba(180,137,67,0.14)" stroke="currentColor" strokeWidth="1" />
          <path d="M52 92 C66 80 84 80 94 92 C78 98 62 98 52 92Z" fill="rgba(200,118,85,0.12)" stroke="currentColor" strokeWidth="1" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      className={`illustration botanical botanical--sprig${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 80 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path className="botanical-stem" d="M40 8 C38 48 42 96 40 152" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path className="botanical-leaf" d="M40 36 C22 32 12 44 18 58 C28 54 38 46 40 36Z" fill="rgba(24,54,47,0.12)" stroke="currentColor" strokeWidth="1" />
      <path className="botanical-leaf" d="M40 36 C58 30 70 42 64 56 C54 54 42 46 40 36Z" fill="rgba(180,137,67,0.14)" stroke="currentColor" strokeWidth="1" />
      <path className="botanical-leaf" d="M40 78 C24 76 16 90 24 102 C32 96 40 88 40 78Z" fill="rgba(24,54,47,0.1)" stroke="currentColor" strokeWidth="1" />
      <path className="botanical-leaf" d="M40 78 C56 74 66 88 58 102 C50 96 42 88 40 78Z" fill="rgba(200,118,85,0.12)" stroke="currentColor" strokeWidth="1" />
      <path className="botanical-leaf" d="M40 116 C28 118 24 132 32 140 C38 132 40 124 40 116Z" fill="rgba(180,137,67,0.12)" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
