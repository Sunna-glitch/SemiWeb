import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'

const TransitionContext = createContext(() => {})

/**
 * Devuelve una función `go(to, origin)` que navega reproduciendo
 * una transición de círculo: se cierra cubriendo la pantalla y
 * se vuelve a abrir mostrando la página destino.
 */
export function useCircleTransition() {
  return useContext(TransitionContext)
}

export default function CircleTransition({ children }) {
  const navigate = useNavigate()
  const reduce = useReducedMotion()
  const [wipe, setWipe] = useState(null) // { x, y, r, phase }
  const pendingTo = useRef(null)

  const go = useCallback(
    (to, origin) => {
      if (reduce || !origin) {
        navigate(to)
        return
      }
      const { x, y } = origin
      // radio hasta la esquina más lejana para cubrir toda la pantalla
      const r = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )
      pendingTo.current = to
      setWipe({ x, y, r, phase: 'closing' })
    },
    [navigate, reduce],
  )

  const handleAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return
    if (wipe?.phase === 'closing') {
      navigate(pendingTo.current)
      setWipe((w) => (w ? { ...w, phase: 'opening' } : w))
    } else {
      setWipe(null)
      pendingTo.current = null
    }
  }

  return (
    <TransitionContext.Provider value={go}>
      {children}
      {wipe && (
        <div className="circle-wipe-layer" aria-hidden="true">
          <div
            key={wipe.phase}
            className={`circle-wipe circle-wipe--${wipe.phase}`}
            style={{
              '--cx': `${wipe.x}px`,
              '--cy': `${wipe.y}px`,
              '--cr': `${wipe.r}px`,
            }}
            onAnimationEnd={handleAnimationEnd}
          />
        </div>
      )}
    </TransitionContext.Provider>
  )
}
