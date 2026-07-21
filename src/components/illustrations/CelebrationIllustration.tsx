interface IllustrationProps {
  className?: string
  animated?: boolean
}

export function CelebrationIllustration({ className, animated = true }: IllustrationProps) {
  return (
    <svg
      className={`illustration celebration-illustration${animated ? ' is-animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 220 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="heart heart--main"
        d="M110 148 C78 122 58 98 58 76 C58 58 72 48 88 48 C98 48 106 54 110 62 C114 54 122 48 132 48 C148 48 162 58 162 76 C162 98 142 122 110 148Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(200,118,85,0.12)"
      />
      <circle className="confetti confetti--1" cx="42" cy="58" r="3.5" fill="var(--gold)" />
      <circle className="confetti confetti--2" cx="178" cy="72" r="3" fill="var(--terracotta)" />
      <rect className="confetti confetti--3" x="48" y="108" width="8" height="8" rx="1.5" fill="var(--green)" transform="rotate(18 52 112)" />
      <rect className="confetti confetti--4" x="168" y="118" width="7" height="7" rx="1.5" fill="var(--gold-soft)" transform="rotate(-22 171 121)" />
      <path className="confetti confetti--5" d="M86 36 l4 10 l-10 -4 z" fill="var(--terracotta)" />
      <path className="confetti confetti--6" d="M148 40 l4 9 l-9 -3.5 z" fill="var(--gold)" />
      <path className="star" d="M190 48 l2.2 5.2 5.6.4 -4.2 3.6 1.3 5.5L190 60 l-4.9 2.7 1.3-5.5 -4.2-3.6 5.6-.4z" fill="var(--gold)" />
    </svg>
  )
}
