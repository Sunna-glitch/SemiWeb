import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import { useCircleTransition } from '../components/CircleTransition.jsx'

export default function Home() {
  const go = useCircleTransition()

  const handleVerRecuperacion = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.preventDefault()
    go('/recuperacion', {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <PageTransition>
      <section className="container hero">
        <span className="hero-eyebrow reveal reveal-1">Recuperación</span>

        <h1 className="hero-title reveal reveal-2">
          Adrian <span className="hero-title-accent">Recuperacion</span>
        </h1>

        <p className="hero-description reveal reveal-3">
          Esta página fue hecha con el fin de que todos puedan ver (con un muy buen
          diseño) que he cumplido con mis asignaciones.
        </p>

        <div className="hero-actions reveal reveal-4">
          <Link
            to="/recuperacion"
            className="btn btn-primary"
            onClick={handleVerRecuperacion}
          >
            Ver recuperación
            <span className="btn-arrow btn-arrow-right" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
