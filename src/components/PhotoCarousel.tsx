import { useCallback, useId, useState } from 'react'

export interface CarouselSlide {
  src: string
  alt: string
}

interface PhotoCarouselProps {
  slides: readonly CarouselSlide[]
  label: string
}

export function PhotoCarousel({ slides, label }: PhotoCarouselProps) {
  const labelId = useId()
  const [index, setIndex] = useState(0)
  const total = slides.length
  const current = slides[index]

  const goTo = useCallback(
    (next: number) => {
      if (total === 0) return
      setIndex(((next % total) + total) % total)
    },
    [total],
  )

  if (!current) return null

  return (
    <div className="photo-carousel" role="region" aria-roledescription="carrusel" aria-labelledby={labelId}>
      <p id={labelId} className="visually-hidden">
        {label}
      </p>

      <div className="photo-carousel__frame">
        <img
          key={current.src}
          className="photo-carousel__image"
          src={current.src}
          alt={current.alt}
          width={800}
          height={1000}
          decoding="async"
          fetchPriority="low"
        />
      </div>

      <div className="photo-carousel__controls">
        <button
          type="button"
          className="photo-carousel__nav"
          onClick={() => goTo(index - 1)}
          aria-label="Foto anterior"
        >
          Anterior
        </button>
        <p className="photo-carousel__status" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button
          type="button"
          className="photo-carousel__nav"
          onClick={() => goTo(index + 1)}
          aria-label="Foto siguiente"
        >
          Siguiente
        </button>
      </div>

      <div className="photo-carousel__dots" role="tablist" aria-label="Elegir foto">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            className={`photo-carousel__dot${slideIndex === index ? ' is-active' : ''}`}
            aria-selected={slideIndex === index}
            aria-label={`Foto ${slideIndex + 1}`}
            onClick={() => goTo(slideIndex)}
          />
        ))}
      </div>
    </div>
  )
}
