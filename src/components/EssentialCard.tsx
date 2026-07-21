import type { EssentialItem } from '../data/essentials'
import { useInView } from '../hooks/useInView'
import {
  AllergensIllustration,
  CelebrationIllustration,
  ClockIllustration,
  DanceShoesIllustration,
  FanIllustration,
  PhoneIllustration,
  QrIllustration,
} from './illustrations'

interface EssentialCardProps {
  item: EssentialItem
  checked: boolean
  onToggle: (id: string) => void
}

function Illustration({ type }: { type: EssentialItem['illustration'] }) {
  switch (type) {
    case 'fan':
      return <FanIllustration />
    case 'allergens':
      return (
        <div className="essential-card__allergen-art">
          <AllergensIllustration />
          <QrIllustration className="essential-card__qr" />
        </div>
      )
    case 'shoes':
      return <DanceShoesIllustration />
    case 'phone':
      return <PhoneIllustration />
    case 'clock':
      return <ClockIllustration />
    case 'celebration':
      return <CelebrationIllustration />
  }
}

export function EssentialCard({ item, checked, onToggle }: EssentialCardProps) {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <article
      ref={ref}
      id={item.id}
      className={`essential-card essential-card--${item.tone} essential-card--${item.layout} reveal${inView ? ' is-visible' : ''}${checked ? ' is-checked' : ''}`}
    >
      <div className="essential-card__media" aria-hidden="true">
        <Illustration type={item.illustration} />
      </div>

      <div className="essential-card__body">
        {item.tag ? <span className="essential-card__tag">{item.tag}</span> : null}
        <h3 className="essential-card__title">
          {item.titleLines.map((line) => (
            <span key={line} className="essential-card__title-line">
              {line}
            </span>
          ))}
        </h3>
        <p className="essential-card__text">{item.body}</p>
        {item.extraBody ? <p className="essential-card__text essential-card__text--extra">{item.extraBody}</p> : null}
        {item.cta ? (
          <a className="btn btn--link" href={item.cta.href} target="_blank" rel="noreferrer">
            {item.cta.label}
          </a>
        ) : null}

        <label className="essential-card__check">
          <input
            type="checkbox"
            checked={checked}
            onChange={() => onToggle(item.id)}
            aria-label={`${item.checkLabel}: ${item.title}`}
          />
          <span className="essential-card__check-ui" aria-hidden="true">
            <span className="essential-card__check-mark" />
          </span>
          <span className="essential-card__check-label">{item.checkLabel}</span>
        </label>
      </div>
    </article>
  )
}
