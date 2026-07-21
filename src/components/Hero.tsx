import { SITE } from '../data/essentials'
import { BotanicalDecoration, CelebrationIllustration } from './illustrations'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <BotanicalDecoration className="hero__botanical hero__botanical--side" variant="sprig" />

      <div className="hero__content">
        <p className="hero__date">{SITE.dateShort}</p>
        <h1 id="hero-title" className="hero__title">
          Essentials para
          <br />
          el gran día
        </h1>
        <p className="hero__lead">
          Unos pequeños recordatorios para que vengas preparado, estés cómodo y disfrutes con
          nosotros de principio a fin.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#recordatorios">
            Ver recordatorios
          </a>
        </div>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <CelebrationIllustration className="hero__illustration" />
        <BotanicalDecoration className="hero__wreath" variant="wreath" />
      </div>

      <a className="hero__scroll" href="#intro" aria-label="Desplazarse a la introducción">
        <span className="hero__scroll-line" aria-hidden="true" />
        <span>Descubre</span>
      </a>
    </section>
  )
}
