import { useInView } from '../hooks/useInView'
import { BotanicalDecoration } from './illustrations'

export function Intro() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      id="intro"
      ref={ref}
      className={`intro reveal${inView ? ' is-visible' : ''}`}
      aria-labelledby="intro-title"
    >
      <BotanicalDecoration className="intro__sprig" variant="sprig" />
      <p className="eyebrow">Sin dramas, sin olvidos</p>
      <h2 id="intro-title" className="intro__title">
        Todo lo necesario,
        <br />
        en un solo lugar
      </h2>
      <p className="intro__text">
        Hemos preparado unos pequeños recordatorios para que puedas disfrutar del día con total
        tranquilidad.
      </p>
    </section>
  )
}
