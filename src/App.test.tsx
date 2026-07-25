import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { CHECKLIST_STORAGE_KEY, essentials, SITE } from './data/essentials'

describe('Essentials page', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('renders all reminder cards', () => {
    render(<App />)

    for (const item of essentials) {
      expect(screen.getByRole('heading', { name: item.title })).toBeInTheDocument()
    }
  })

  it('updates checklist progress and persists to localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('0 de 6 preparados')).toBeInTheDocument()

    await user.click(screen.getByText('Lo tengo'))

    expect(screen.getByText('1 de 6 preparados')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) ?? '[]')).toContain('fan')

    await user.click(screen.getByText('Preparados'))
    expect(screen.getByText('2 de 6 preparados')).toBeInTheDocument()
  })

  it('restores checklist state from localStorage', () => {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(['fan', 'phone']))
    render(<App />)

    expect(screen.getByText('2 de 6 preparados')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /Lo tengo: Tu abanico/i })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: /Cargado: El móvil/i })).toBeChecked()
  })

  it('shows completion message and can reset the checklist', async () => {
    const user = userEvent.setup()
    localStorage.setItem(
      CHECKLIST_STORAGE_KEY,
      JSON.stringify(essentials.map((item) => item.id)),
    )
    render(<App />)

    expect(screen.getByText('¡Todo preparado!')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /Reiniciar checklist/i }))
    expect(screen.getByText('0 de 6 preparados')).toBeInTheDocument()
    expect(localStorage.getItem(CHECKLIST_STORAGE_KEY)).toBe('[]')
  })

  it('links to the main wedding website from the header', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: /Web principal/i })).toHaveAttribute(
      'href',
      SITE.links.main,
    )
  })

  it('does not expose early Moments or allergens shortcuts', () => {
    render(<App />)

    expect(screen.queryByRole('link', { name: /Abrir Moments/i })).not.toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: /Consultar información de alérgenos/i }),
    ).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Compartir/i })).not.toBeInTheDocument()
  })

  it('shows religious celebration wording in the journey', () => {
    render(<App />)

    expect(screen.getByText('Celebración religiosa', { selector: '.journey__label' })).toBeInTheDocument()
  })

  it('renders bus departure and return details with map links', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /Autobús del día/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Punto de recogida cerca de la celebración religiosa/i })).toHaveAttribute(
      'href',
      'https://maps.app.goo.gl/sbDm6FR7vgK5yUxJ8',
    )
    expect(screen.getByRole('link', { name: /Iglesia Epifanía del Señor/i })).toHaveAttribute(
      'href',
      'https://maps.app.goo.gl/SBsrPZjB1M2YzKkg9',
    )
    expect(screen.getAllByRole('link', { name: /Masía San Antonio de Poyo/i })[0]).toHaveAttribute(
      'href',
      'https://maps.app.goo.gl/8fdkMbNC4TLLgVVBA',
    )
    expect(screen.getByText(/19:15 – 19:30/i)).toBeInTheDocument()
    expect(screen.getByText(/02:00 h/i)).toBeInTheDocument()
    expect(screen.getByText(/04:00 h/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Zona de Mestalla/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Gran Vía con calle Ruzafa/i).length).toBeGreaterThan(0)
  })

  it('renders the cat adoption help section with a photo carousel', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /Buscan familia/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Goliath' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Stitch' })).toBeInTheDocument()
    expect(screen.getByText(/Todas sus vacunas/i)).toBeInTheDocument()
    expect(screen.getByText(/Esterilizados/i)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /Galería de fotos/i })).toBeInTheDocument()
    expect(screen.queryByAltText(/Flyer de adopción/i)).not.toBeInTheDocument()
  })
})
