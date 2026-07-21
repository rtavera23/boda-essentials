import { adoption } from '../data/essentials'
import { useInView } from '../hooks/useInView'
import { PhotoCarousel } from './PhotoCarousel'

export function CatAdoption() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      id="adopcion"
      ref={ref}
      className={`adoption reveal${inView ? ' is-visible' : ''}`}
      aria-labelledby="adoption-title"
    >
      <p className="eyebrow">{adoption.eyebrow}</p>
      <h2 id="adoption-title" className="adoption__title">
        {adoption.title}
      </h2>
      <p className="adoption__lead">{adoption.lead}</p>
      <p className="adoption__ready">{adoption.ready}</p>
      <p className="adoption__location">{adoption.location}</p>

      <div className="adoption__cats">
        {adoption.cats.map((cat) => (
          <article key={cat.id} className="adoption-cat">
            <h3 className="adoption-cat__name">{cat.name}</h3>
            <p className="adoption-cat__text">{cat.description}</p>
          </article>
        ))}
      </div>

      <ul className="adoption__traits">
        {adoption.traits.map((trait) => (
          <li key={trait.id}>{trait.label}</li>
        ))}
      </ul>

      <p className="adoption__includes">{adoption.includes}</p>

      <PhotoCarousel slides={adoption.gallery} label="Galería de fotos de Goliath y Stitch" />

      <p className="adoption__contact">{adoption.contact}</p>
    </section>
  )
}
