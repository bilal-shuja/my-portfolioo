"use client"

import { motion } from "framer-motion"

export function LiquidGlassBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated liquid blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-br from-blue-400/30 to-purple-600/30 blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-gradient-to-br from-purple-400/25 to-pink-600/25 blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 5,
        }}
      />

      <motion.div
        className="absolute -bottom-40 left-1/3 w-72 h-72 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-600/20 blur-3xl"
        animate={{
          x: [0, -60, 0],
          y: [0, -40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 10,
        }}
      />

      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 backdrop-blur-[1px]" />
    </div>
  )
}
