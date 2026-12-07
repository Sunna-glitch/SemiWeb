import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="container detail">
        <p className="section-kicker">Error 404</p>
        <h1 className="detail-title">Esta página no existe</h1>
        <p className="section-description">
          La dirección que intentas abrir no corresponde a ninguna sección del
          sitio.
        </p>
        <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
          <Link to="/" className="btn btn-primary">
            Volver al inicio
          </Link>
          <Link to="/recuperacion" className="btn btn-ghost">
            Ver recuperación
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
