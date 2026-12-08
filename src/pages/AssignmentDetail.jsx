import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'
import {
  getAssignment,
  getPrevious,
  getNext,
  formatNumber,
  totalAssignments,
} from '../data/assignments.js'

export default function AssignmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const numericId = Number(id)
  const assignment = Number.isInteger(numericId) ? getAssignment(numericId) : null
  const previous = assignment ? getPrevious(assignment.id) : null
  const next = assignment ? getNext(assignment.id) : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [numericId])

  if (!assignment) {
    return (
      <PageTransition>
        <div className="container detail">
          <h1 className="detail-title">Asignación no encontrada</h1>
          <p className="section-description">
            El número {id} no corresponde a ninguna de las {totalAssignments}{' '}
            asignaciones.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
            <Link to="/recuperacion" className="btn btn-primary">
              Ver todas las asignaciones
            </Link>
          </div>
        </div>
      </PageTransition>
    )
  }

  const number = formatNumber(assignment.id)

  return (
    <PageTransition>
      <div className="container detail">
        <Link to="/recuperacion" className="back-link reveal reveal-1">
          <span className="btn-arrow" aria-hidden="true">
            ←
          </span>
          Todas las asignaciones
        </Link>
        <div key={assignment.id} className="fade-in">
          <div className="detail-meta reveal reveal-2">
            <span className="detail-number">Asignación {number}</span>
            <span className="detail-counter">
              {assignment.id} de {totalAssignments}
            </span>
          </div>

          <h1 className="detail-title reveal reveal-3">{assignment.title}</h1>
          <div className="detail-rule reveal reveal-3" aria-hidden="true" />

          <section className="reflection">
            <p className="reflection-label reveal reveal-4">Que aprendí</p>
            <p className="reflection-text reveal reveal-4">
              {assignment.reflection}
            </p>
          </section>
        </div>

        <nav className="detail-nav reveal reveal-5" aria-label="Navegación entre asignaciones">
          <button
            type="button"
            className="nav-btn prev"
            onClick={() => previous && navigate(`/recuperacion/${previous.id}`)}
            aria-disabled={!previous}
            aria-label={
              previous
                ? `Asignación anterior: ${previous.title}`
                : 'No hay asignación anterior'
            }
          >
            <span className="nav-dir">
              <span className="btn-arrow btn-arrow-left" aria-hidden="true">
                ←
              </span>
              Anterior
            </span>
            {previous ? (
              <span className="nav-title">
                {formatNumber(previous.id)}. {previous.title}
              </span>
            ) : (
              <span className="nav-placeholder">Primera asignación</span>
            )}
          </button>

          <button
            type="button"
            className="nav-btn next"
            onClick={() => next && navigate(`/recuperacion/${next.id}`)}
            aria-disabled={!next}
            aria-label={
              next
                ? `Asignación siguiente: ${next.title}`
                : 'No hay asignación siguiente'
            }
          >
            <span className="nav-dir">
              Siguiente
              <span className="btn-arrow btn-arrow-right" aria-hidden="true">
                →
              </span>
            </span>
            {next ? (
              <span className="nav-title">
                {formatNumber(next.id)}. {next.title}
              </span>
            ) : (
              <span className="nav-placeholder">Última asignación</span>
            )}
          </button>
        </nav>
      </div>
    </PageTransition>
  )
}
