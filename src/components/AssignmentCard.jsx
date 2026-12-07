import { Link } from 'react-router-dom'
import { formatNumber } from '../data/assignments.js'

/**
 * Tarjeta individual de asignación.
 * Al pulsarla navega a su página /recuperacion/{id}.
 * La animación de entrada es CSS (clase .reveal).
 */
export default function AssignmentCard({ assignment, index = 0 }) {
  const number = formatNumber(assignment.id)

  return (
    <Link
      to={`/recuperacion/${assignment.id}`}
      className="card reveal"
      style={{ animationDelay: `${Math.min(index * 0.045, 0.5)}s` }}
      aria-label={`Asignación ${number}: ${assignment.title}`}
    >
      <span className="card-top">
        <span className="card-number">{number}</span>
        <span className="card-cta">
          Leer
          <span aria-hidden="true">→</span>
        </span>
      </span>
      <span className="card-title">{assignment.title}</span>
      <span className="card-excerpt">{assignment.reflection}</span>
    </Link>
  )
}
