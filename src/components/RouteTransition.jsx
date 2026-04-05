import { motion } from 'framer-motion'
import { ROUTE_TRANSITIONS } from '../config/routes.js'

export default function RouteTransition({ children, transition = 'default' }) {
  const config = ROUTE_TRANSITIONS[transition] || ROUTE_TRANSITIONS.default

  return (
    <motion.div
      {...config}
    >
      {children}
    </motion.div>
  )
}
