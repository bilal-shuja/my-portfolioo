
"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Home, User, Code, Briefcase, Mail, Sparkles, ChevronRight , Braces} from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("header")
  const [scrolled, setScrolled] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const navItems = [
    { id: "header", label: "Home", icon: Home, color: "from-blue-500 to-cyan-400" },
    { id: "skills", label: "Skills", icon: Code, color: "from-purple-500 to-pink-400" },
    { id: "about", label: "About", icon: User, color: "from-green-500 to-emerald-400" },
    { id: "projects", label: "Projects", icon: Briefcase, color: "from-orange-500 to-red-400" },
    { id: "contact", label: "Contact", icon: Mail, color: "from-indigo-500 to-blue-400" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id))
      const scrollPosition = window.scrollY + 100

      setScrolled(window.scrollY > 50)

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Desktop Vertical Navigation */}
      <motion.nav
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed left-6 top-1/2 transform -translate-y-1/2 z-50 hidden md:block"
      >
        <motion.div
          animate={{
            scale: scrolled ? 0.95 : 1,
          }}
          transition={{ duration: 0.3 }}
          className="relative flex flex-col items-center gap-3 p-4 rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl"
        >
          {/* Animated background glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-50 blur-xl" />
          <div className="absolute inset-[1px] rounded-3xl bg-gradient-to-b from-slate-900/95 to-slate-800/95 backdrop-blur-2xl" />

          {/* Floating sparkles */}
          <motion.div
            animate={{ 
              rotate: 360,
              y: [0, -5, 0],
            }}
            transition={{ 
              rotate: { duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
            }}
            className="absolute -top-3 -right-3 text-gradient bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            <Sparkles className="h-5 w-5 text-blue-400" />
          </motion.div>

          <motion.div
            animate={{ 
              rotate: -360,
              x: [0, 3, 0],
            }}
            transition={{ 
              rotate: { duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
              x: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }
            }}
            className="absolute -bottom-3 -left-3 text-pink-400"
          >
            <Sparkles className="h-4 w-4" />
          </motion.div>

          {/* Logo/Brand at top */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative mb-4 p-3 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                <Braces />
              </span>
            </div>
          </motion.div>

          {/* Navigation Items */}
          <div className="relative flex flex-col gap-2">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              const isHovered = hoveredItem === item.id

              return (
                <motion.div
                  key={item.id}
                  className="relative group"
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <motion.button
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.8 }}
                    className={`relative flex items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300 group ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} shadow-2xl shadow-current/25`
                        : "bg-slate-800/50 hover:bg-slate-700/70 border border-white/5 hover:border-white/10"
                    }`}
                  >
                    {/* Active indicator line */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-white to-white/80 rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}

                    <Icon
                      className={`h-6 w-6 transition-all duration-300 ${
                        isActive 
                          ? "text-white scale-110" 
                          : "text-slate-400 group-hover:text-white group-hover:scale-110"
                      }`}
                    />

                    {/* Glow effect for active item */}
                    {isActive && (
                      <motion.div
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.color} opacity-20 blur-xl`}
                        animate={{ opacity: [0.2, 0.4, 0.2] }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      />
                    )}
                  </motion.button>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {(isHovered || isActive) && (
                      <motion.div
                        initial={{ opacity: 0, x: -20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -20, scale: 0.8 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="absolute left-20 top-1/2 transform -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-white/10 shadow-2xl whitespace-nowrap"
                      >
                        <span className="text-white font-medium">{item.label}</span>
                        <ChevronRight className="h-4 w-4 text-slate-400" />
                        
                        {/* Tooltip arrow */}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-slate-900 rotate-45 border-l border-b border-white/10" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* Bottom decorative element */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            className="mt-4 w-8 h-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          />
        </motion.div>
      </motion.nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.5, delay: 1 }}
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-6 right-6 z-50 p-4 rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-2xl border border-white/20 shadow-2xl"
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
            {isOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
          </motion.div>
          
          {/* Floating particles around mobile menu button */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute -top-1 -right-1 text-blue-400"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-gradient-to-br from-slate-900/98 via-slate-800/95 to-slate-900/98 backdrop-blur-3xl"
            >
              {/* Animated background particles */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
                    animate={{
                      x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                      y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                    }}
                    transition={{
                      duration: Math.random() * 10 + 10,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    style={{
                      left: Math.random() * 100 + "%",
                      top: Math.random() * 100 + "%",
                    }}
                  />
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="flex flex-col items-center justify-center h-full space-y-6"
              >
                {navItems.map((item, index) => {
                  const Icon = item.icon
                  const isActive = activeSection === item.id

                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 50, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                      whileHover={{ scale: 1.1, y: -8 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(item.id)}
                      className={`relative flex items-center gap-6 px-12 py-6 rounded-3xl text-xl font-semibold transition-all duration-300 group ${
                        isActive
                          ? `bg-gradient-to-r ${item.color} text-white shadow-2xl shadow-current/25`
                          : "text-slate-300 hover:text-white hover:bg-slate-800/50 border border-white/5 hover:border-white/20"
                      }`}
                    >
                      <Icon className={`h-8 w-8 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                      <span>{item.label}</span>
                      
                      {/* Mobile active indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/10 to-transparent"
                          animate={{ opacity: [0.3, 0.6, 0.3] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                        />
                      )}
                    </motion.button>
                  )
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}