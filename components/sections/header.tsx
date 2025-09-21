
"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Code, Sparkles, Star, Zap, Coffee } from "lucide-react"
import { ParticlesBackground } from "@/components/particles-background"

export function Header() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [showCursor, setShowCursor] = useState(true)

  const roles = [
    "Software Engineer",
    "UI/UX Enthusiast",
    "Problem Solver",
    "Code Architect",
    "Tech Innovator"
  ]

  const floatingIcons = [
    { Icon: Code, delay: 0, color: "text-blue-400" },
    { Icon: Sparkles, delay: 0.5, color: "text-purple-400" },
    { Icon: Star, delay: 1, color: "text-yellow-400" },
    { Icon: Zap, delay: 1.5, color: "text-green-400" },
    { Icon: Coffee, delay: 2, color: "text-orange-400" },
  ]

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    let timeoutId: NodeJS.Timeout

    if (isTyping) {
      if (displayedText.length < currentRole.length) {
        timeoutId = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1))
        }, 100)
      } else {
        timeoutId = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
      }
    } else {
      if (displayedText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1))
        }, 50)
      } else {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeoutId)
  }, [displayedText, isTyping, currentRoleIndex, roles])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => clearInterval(cursorInterval)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  }

  const scrollToNext = () => {
    const nextSection = document.querySelector("#skills")
    nextSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticlesBackground />

      {/* Enhanced gradient overlay with animated colors */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/30 to-pink-900/40 backdrop-blur-[1px]"
        animate={{
          background: [
            "linear-gradient(135deg, rgb(30 58 138 / 0.4), rgb(88 28 135 / 0.3), rgb(157 23 77 / 0.4))",
            "linear-gradient(135deg, rgb(79 70 229 / 0.4), rgb(147 51 234 / 0.3), rgb(236 72 153 / 0.4))",
            "linear-gradient(135deg, rgb(30 58 138 / 0.4), rgb(88 28 135 / 0.3), rgb(157 23 77 / 0.4))"
          ]
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut"
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 border border-white/10 rounded-full"
            animate={{
              x: [0, Math.sin(i) * 100, 0],
              y: [0, Math.cos(i) * 80, 0],
              rotate: [0, 360],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + i * 8}%`,
            }}
          />
        ))}
      </div>

      {/* Floating icons around the content */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map(({ Icon, delay, color }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0.6, 1], 
              scale: [0, 1, 1.2, 1],
              y: [0, -20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              delay: delay + 2,
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
            className={`absolute ${color}`}
            style={{
              left: `${15 + index * 17}%`,
              top: `${25 + (index % 2) * 40}%`,
            }}
          >
            <Icon className="h-8 w-8 opacity-30" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Enhanced greeting */}
        <motion.div variants={itemVariants} className="mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 backdrop-blur-sm mb-6"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Sparkles className="h-5 w-5 text-blue-400" />
            </motion.div>
            <span className="text-sm text-slate-300 font-medium">Welcome to my digital space</span>
          </motion.div>
        </motion.div>

        {/* Enhanced name with glitch effect */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.h1
            className="relative text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.span
              className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut"
              }}
              style={{
                backgroundSize: "200% 200%"
              }}
            >
            BILAL SHUJA
            </motion.span>
            
            {/* Glitch overlay effect */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent opacity-0"
              animate={{
                opacity: [0, 0.3, 0],
                x: [0, -2, 2, 0],
              }}
              transition={{
                duration: 0.1,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            >
              Bilal Shuja
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Typewriter role section */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium mb-6 h-16 flex items-center justify-center">
            {/* <span className="text-slate-300 mr-2">I'm a</span> */}
            <motion.span
              className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-bold"
              key={currentRoleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {displayedText}
              <motion.span
                className="text-blue-400 font-normal"
                animate={{ opacity: showCursor ? 1 : 0 }}
                transition={{ duration: 0.1 }}
              >
                |
              </motion.span>
            </motion.span>
          </div>
        </motion.div>

        {/* Enhanced description */}
        <motion.div variants={itemVariants} className="mb-12">
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed px-4"
            whileHover={{ scale: 1.02, color: "rgb(203 213 225)" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Transforming ideas into{" "}
            <motion.span
              className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold"
              whileHover={{ scale: 1.1 }}
            >
              elegant digital experiences
            </motion.span>
            {" "}with cutting-edge technologies, clean code, and pixel-perfect design
          </motion.p>
        </motion.div>

        {/* Enhanced CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 px-4"
        >
          <motion.button
            className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-semibold overflow-hidden"
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 0.6,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
              }}
            />
            <span className="relative flex items-center gap-2">
              <Zap className="h-5 w-5" />
              View My Work
            </span>
          </motion.button>

          <motion.button
            className="group relative w-full sm:w-auto px-8 py-4 border-2 border-white/20 text-white rounded-2xl font-semibold backdrop-blur-sm hover:bg-white/5 overflow-hidden"
            whileHover={{ 
              scale: 1.05, 
              y: -3,
              borderColor: "rgba(255, 255, 255, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            <span className="relative flex items-center gap-2">
              <Coffee className="h-5 w-5" />
              Let's Connect
            </span>
          </motion.button>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8 mb-16 text-slate-400"
        >
          {[
            { number: "4+", label: "Years Experience" },
            { number: "45+", label: "Projects Built" },
            { number: "100%", label: "Passion Driven" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              whileHover={{ scale: 1.1, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div
                className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + index * 0.2 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Enhanced scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
      >
        <motion.button
          onClick={scrollToNext}
          className="group flex flex-col items-center text-slate-400 hover:text-white transition-colors duration-300"
          whileHover={{ scale: 1.1 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ 
              repeat: Number.POSITIVE_INFINITY, 
              duration: 2, 
              ease: "easeInOut" 
            }}
            className="flex flex-col items-center"
          >
            <span className="text-sm mb-3 font-medium">Explore More</span>
            <motion.div
              className="relative p-2 rounded-full border border-white/20 group-hover:border-white/40 transition-colors duration-300"
              whileHover={{ boxShadow: "0 0 20px rgba(147, 51, 234, 0.3)" }}
            >
              <ChevronDown className="h-5 w-5" />
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  )
}