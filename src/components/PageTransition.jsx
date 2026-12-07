import { motion, useReducedMotion } from 'framer-motion'

/**
 * Transición de página.
 * La entrada la resuelve CSS (`.reveal` en los hijos) y la salida
 * Framer Motion mediante `AnimatePresence` en App.jsx.
 */
export default function PageTransition({ children }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={false}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
      transition={reduce ? { duration: 0 } : { duration: 0.28, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
