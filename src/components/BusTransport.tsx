import { busService } from '../data/essentials'
import { useInView } from '../hooks/useInView'

function MapsLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="bus__maps-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="bus__maps-hint"> Ver en Maps</span>
    </a>
  )
}

export function BusTransport() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      id="autobus"
      ref={ref}
      className={`bus reveal${inView ? ' is-visible' : ''}`}
      aria-labelledby="bus-title"
    >
      <p className="eyebrow">Cómo moverse</p>
      <h2 id="bus-title" className="bus__title">
        {busService.title}
      </h2>
      <p className="bus__lead">{busService.lead}</p>

      <article className="bus-card bus-card--outbound">
        <p className="bus-card__eyebrow">{busService.outbound.label}</p>
        <h3 className="bus-card__time">{busService.outbound.time}</h3>
        <dl className="bus-card__details">
          <div>
            <dt>Sale desde</dt>
            <dd>
              <MapsLink href={busService.outbound.from.mapsUrl}>
                {busService.outbound.from.label}
              </MapsLink>
            </dd>
          </div>
          <div>
            <dt>Destino</dt>
            <dd>
              <MapsLink href={busService.outbound.to.mapsUrl}>
                {busService.outbound.to.label}
              </MapsLink>
            </dd>
          </div>
        </dl>
        <p className="bus-card__note">{busService.outbound.note}</p>
      </article>

      <div className="bus__returns">
        {busService.returns.map((trip) => (
          <article key={trip.label} className="bus-card bus-card--return">
            <p className="bus-card__eyebrow">{trip.label}</p>
            <h3 className="bus-card__time">{trip.time}</h3>
            <p className="bus-card__stops-label">Paradas</p>
            <ul className="bus-card__stops">
              {trip.stops.map((stop) => (
                <li key={stop}>{stop}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="bus__venues">
        <p>
          <span>Celebración religiosa</span>
          <MapsLink href={busService.venues.ceremony.mapsUrl}>
            {busService.venues.ceremony.label}
          </MapsLink>
        </p>
        <p>
          <span>Masía</span>
          <MapsLink href={busService.venues.reception.mapsUrl}>
            {busService.venues.reception.label}
          </MapsLink>
        </p>
      </div>
    </section>
  )
}
