import { essentials } from './data/essentials'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { ChecklistProgress } from './components/ChecklistProgress'
import { EssentialCard } from './components/EssentialCard'
import { WeddingJourney } from './components/WeddingJourney'
import { BusTransport } from './components/BusTransport'
import { CatAdoption } from './components/CatAdoption'
import { Footer } from './components/Footer'
import { useChecklist } from './hooks/useChecklist'
import './styles/globals.css'
import './styles/animations.css'

export default function App() {
  const { completed, total, isComplete, toggle, reset, isChecked } = useChecklist()

  return (
    <div className="app" id="top">
      <a className="skip-link" href="#recordatorios">
        Saltar a recordatorios
      </a>
      <Header />
      <main>
        <Hero />
        <Intro />
        <section id="recordatorios" className="essentials" aria-labelledby="essentials-title">
          <div className="essentials__header">
            <h2 id="essentials-title" className="essentials__title">
              Recordatorios
              <br />
              para el gran día
            </h2>
            <ChecklistProgress
              completed={completed}
              total={total}
              isComplete={isComplete}
              onReset={reset}
            />
          </div>
          <div className="essentials__grid">
            {essentials.map((item) => (
              <EssentialCard
                key={item.id}
                item={item}
                checked={isChecked(item.id)}
                onToggle={toggle}
              />
            ))}
          </div>
        </section>
        <WeddingJourney />
        <BusTransport />
        <CatAdoption />
      </main>
      <Footer />
    </div>
  )
}
