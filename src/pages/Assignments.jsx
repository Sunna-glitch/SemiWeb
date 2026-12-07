import { useMemo, useState } from 'react'
import PageTransition from '../components/PageTransition.jsx'
import AssignmentCard from '../components/AssignmentCard.jsx'
import { assignments, totalAssignments } from '../data/assignments.js'

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export default function Assignments() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return assignments
    return assignments.filter((a) =>
      normalize(`${a.title} ${a.reflection}`).includes(q),
    )
  }, [query])

  const isFiltering = query.trim().length > 0

  return (
    <PageTransition>
      <div className="container">
        <header className="section-head">
          <p className="section-kicker reveal reveal-1">Recuperación</p>

          <h1 className="section-title reveal reveal-2">Mis asignaciones</h1>

          <p className="section-description reveal reveal-3">
            Aquí encuentras las {totalAssignments} asignaciones realizadas.
            Puedes buscarlas por título o contenido, genial ¿no?
          </p>

          <div className="reveal reveal-4">
            <div className="search">
              <span className="search-icon" aria-hidden="true">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="search"
                className="search-input"
                placeholder="Buscar por título o contenido…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar asignaciones"
              />
              {isFiltering && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                >
                  ✕
                </button>
              )}
            </div>

            <p className="results-note" aria-live="polite">
              {isFiltering
                ? `${filtered.length} de ${totalAssignments} asignaciones coinciden con “${query.trim()}”`
                : `Mostrando las ${totalAssignments} asignaciones`}
            </p>
          </div>
        </header>

        {filtered.length > 0 ? (
          <div className="cards-grid" key={isFiltering ? 'filtered' : 'all'}>
            {filtered.map((assignment, index) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state fade-in">
            <strong>Sin resultados</strong>
            No encontramos asignaciones que coincidan con tu búsqueda.
          </div>
        )}
      </div>
    </PageTransition>
  )
}
