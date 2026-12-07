import { Link, useLocation } from 'react-router-dom'

export default function Topbar() {
  const { pathname } = useLocation()
  const isDetail = /^\/recuperacion\/\d+$/.test(pathname)

  // En páginas de detalle siempre mostramos el acceso a la lista.
  const showListLink = pathname === '/' || isDetail
  const href = showListLink ? '/recuperacion' : '/'
  const label = showListLink ? 'Ver recuperación' : 'Inicio'

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <Link to="/" className="brand" aria-label="Adrian Recuperacion — inicio">
          <span className="brand-mark" aria-hidden="true">
            AR
          </span>
        </Link>
        <Link to={href} className="topbar-link">
          {label}
        </Link>
      </div>
    </header>
  )
}
