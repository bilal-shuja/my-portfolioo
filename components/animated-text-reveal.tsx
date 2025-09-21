"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedTextRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function AnimatedTextReveal({ children, delay = 0, className = "" }: AnimatedTextRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
