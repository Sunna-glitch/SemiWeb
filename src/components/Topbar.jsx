import { Link, useLocation } from 'react-router-dom'
import { useCircleTransition } from './CircleTransition.jsx'

export default function Topbar() {
  const { pathname } = useLocation()
  const go = useCircleTransition()
  const isDetail = /^\/recuperacion\/\d+$/.test(pathname)

  // En páginas de detalle siempre mostramos el acceso a la lista.
  const showListLink = pathname === '/' || isDetail
  const href = showListLink ? '/recuperacion' : '/'
  const label = showListLink ? 'Ver recuperación' : 'Inicio'

  // Desde el inicio, "Ver recuperación" también usa la transición de círculo.
  const handleLink = (e) => {
    if (pathname !== '/') return
    const rect = e.currentTarget.getBoundingClientRect()
    e.preventDefault()
    go(href, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link to="/" className="brand" aria-label="Adrian Recuperacion — inicio">
          <span className="brand-mark" aria-hidden="true">
            AR
          </span>
        </Link>
        <Link to={href} className="topbar-link" onClick={handleLink}>
          {label}
        </Link>
      </div>
    </header>
  )
}
