import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type AnimatedSectionProps = {
  children: ReactNode
  id?: string
  className?: string
}

export function AnimatedSection({ children, id, className }: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
      className={className}
    >
      {children}
    </motion.section>
  )
}
