"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface SkillCardProps {
  icon: ReactNode
  title: string
  description: string
  delay?: number
}

export function SkillCard({ icon, title, description, delay = 0 }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        scale: 1.05,
        y: -10,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      className="relative group"
    >
      <div className="relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
        {/* Animated background gradient on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            className="mb-4 text-4xl"
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
            transition={{ duration: 0.5 }}
          >
            {icon}
          </motion.div>

          <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-blue-300 transition-colors duration-300">
            {title}
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>

        {/* Hover beam effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          initial={false}
        >
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
        </motion.div>
      </div>
    </motion.div>
  )
}
