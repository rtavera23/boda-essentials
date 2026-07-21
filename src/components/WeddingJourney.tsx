import type { CSSProperties } from 'react'
import { journeySteps } from '../data/essentials'
import { useInView } from '../hooks/useInView'

export function WeddingJourney() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`journey reveal${inView ? ' is-visible' : ''}`}
      aria-labelledby="journey-title"
    >
      <p className="eyebrow">El recorrido</p>
      <h2 id="journey-title" className="journey__title">
        Un día,
        <br />
        cuatro momentos
      </h2>
      <ol className="journey__track">
        {journeySteps.map((step, index) => (
          <li
            key={step}
            className="journey__step"
            style={{ '--step-index': index } as CSSProperties}
          >
            <span className="journey__dot" aria-hidden="true" />
            <span className="journey__label">{step}</span>
            {index < journeySteps.length - 1 ? (
              <span className="journey__line" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  )
}
