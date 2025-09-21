"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Code, Coffee, Lightbulb, Users, Heart, Rocket, Star, Zap, Globe, Award } from "lucide-react"
import { LiquidGlassBackground } from "@/components/liquid-glass-background"
import { AnimatedTextReveal } from "@/components/animated-text-reveal"

export function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [activeCard, setActiveCard] = useState<number | null>(null)
  const { scrollYProgress } = useScroll()
  
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360])
  const scaleProgress = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2])

  const stats = [
    { icon: Code, label: "Projects Completed", value: "45+", color: "from-blue-500 to-cyan-400", bgColor: "from-blue-500/10 to-cyan-400/10" },
    // { icon: Coffee, label: "Cups of Coffee", value: "1000+", color: "from-orange-500 to-amber-400", bgColor: "from-orange-500/10 to-amber-400/10" },
    { icon: Lightbulb, label: "Ideas Implemented", value: "200+", color: "from-yellow-500 to-orange-400", bgColor: "from-yellow-500/10 to-orange-400/10" },
    { icon: Users, label: "Happy Clients", value: "25+", color: "from-green-500 to-emerald-400", bgColor: "from-green-500/10 to-emerald-400/10" },
  ]

  const achievements = [
    { icon: Award, text: "Full Stack Excellence" },
    { icon: Rocket, text: "Innovation Driven" },
    { icon: Star, text: "Quality Focused" },
    { icon: Globe, text: "Global Impact" }
  ]

  const skills = [
    "React & Next.js", "Node.js", "TypeScript", "Python", 
    "AWS", "Docker", "GraphQL", "MongoDB"
  ]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden">
      <LiquidGlassBackground />

      {/* Dynamic background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating orbs */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${60 + i * 20}px`,
              height: `${60 + i * 20}px`,
              background: `linear-gradient(135deg, 
                ${i % 3 === 0 ? 'rgb(59 130 246)' : i % 3 === 1 ? 'rgb(147 51 234)' : 'rgb(236 72 153)'}, 
                transparent)`,
              left: `${10 + i * 15}%`,
              top: `${20 + i * 12}%`,
            }}
            animate={{
              x: [0, 50, 0],
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 backdrop-blur-sm mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Heart className="h-5 w-5 text-pink-400" />
            <span className="text-sm font-medium text-slate-300">Crafted with passion</span>
          </motion.div>

          <motion.h2
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight"
            style={{
              backgroundImage: `linear-gradient(135deg, 
                hsl(${220 + mousePosition.x * 0.5}, 80%, 60%), 
                hsl(${280 + mousePosition.y * 0.3}, 75%, 65%), 
                hsl(${320 + mousePosition.x * 0.4}, 70%, 70%))`,
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut"
            }}
          >
            About Me
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Passionate about creating{" "}
            <motion.span
              className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              extraordinary digital experiences
            </motion.span>
            {" "}that inspire and transform
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Enhanced Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-0.5"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              >
                <div className="w-full h-full rounded-3xl bg-slate-900" />
              </motion.div>

              {/* Glass card for image */}
              <div className="relative p-8 rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.6 }}
                />

                {/* Enhanced Profile with Animated Lightbulb */}
                <motion.div
                  className="relative z-10 aspect-square rounded-2xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 flex items-center justify-center overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {/* Central Lightbulb Icon */}
                  <motion.div
                    className="relative flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Main Pearl White Lightbulb */}
                    <motion.div
                      className="relative"
                      animate={{
                        filter: [
                          "drop-shadow(0 0 20px rgba(248, 250, 252, 0.9))",
                          "drop-shadow(0 0 40px rgba(255, 255, 255, 1))",
                          "drop-shadow(0 0 60px rgba(226, 232, 240, 0.8))",
                          "drop-shadow(0 0 40px rgba(241, 245, 249, 0.9))",
                          "drop-shadow(0 0 20px rgba(248, 250, 252, 0.9))"
                        ]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      }}
                    >
                      <Lightbulb className="h-24 w-24 text-slate-100" />
                    </motion.div>

                    {/* Pearl White Glowing Core */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      animate={{
                        scale: [0.8, 1.3, 0.8],
                        opacity: [0.4, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      }}
                    >
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-slate-100/60 via-white/80 to-gray-100/60 blur-xl" />
                    </motion.div>

                    {/* Pearl white star-like rays */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 bg-gradient-to-r from-transparent via-slate-100 to-transparent"
                        style={{
                          height: '60px',
                          transformOrigin: 'center',
                          transform: `rotate(${i * 45}deg)`,
                        }}
                        animate={{
                          opacity: [0.2, 1, 0.2],
                          scaleY: [0.5, 1.5, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut",
                          delay: i * 0.2
                        }}
                      />
                    ))}

                    {/* Pearl white sparkling particles around lightbulb */}
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={`spark-${i}`}
                        className="absolute w-1 h-1 bg-slate-100 rounded-full shadow-lg shadow-white/50"
                        style={{
                          left: '50%',
                          top: '50%',
                        }}
                        animate={{
                          x: [
                            0,
                            Math.cos(i * Math.PI / 6) * 80,
                            Math.cos(i * Math.PI / 6) * 120,
                            0
                          ],
                          y: [
                            0,
                            Math.sin(i * Math.PI / 6) * 80,
                            Math.sin(i * Math.PI / 6) * 120,
                            0
                          ],
                          opacity: [0, 1, 0.8, 0],
                          scale: [0, 1, 0.5, 0]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeOut",
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Innovation Text Effect */}
                  <motion.div
                    className="absolute bottom-4 left-1/2 transform -translate-x-1/2"
                    animate={{
                      opacity: [0, 1, 0],
                      y: [0, -10, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  >
                    <span className="text-xs font-bold text-slate-200/80 tracking-wider uppercase">
                      Creativity
                    </span>
                  </motion.div>

                  {/* Pearl white Energy Waves */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={`wave-${i}`}
                      className="absolute inset-0 border-2 border-slate-100/20 rounded-2xl"
                      animate={{
                        scale: [1, 1.5, 2],
                        opacity: [0.8, 0.3, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeOut",
                        delay: i * 1
                      }}
                    />
                  ))}

                  {/* Floating idea bubbles */}
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={`bubble-${i}`}
                      className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-blue-400/60 to-purple-400/60 backdrop-blur-sm"
                      animate={{
                        x: [
                          Math.cos(i * Math.PI / 3) * 40,
                          Math.cos((i * Math.PI / 3) + Math.PI) * 60
                        ],
                        y: [
                          Math.sin(i * Math.PI / 3) * 40,
                          Math.sin((i * Math.PI / 3) + Math.PI) * 60
                        ],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [0.5, 1.2, 0.5]
                      }}
                      transition={{
                        duration: 5 + i * 0.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </motion.div>

                {/* Enhanced floating elements */}
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    className={`absolute ${
                      index === 0 ? '-top-4 -right-4' :
                      index === 1 ? '-bottom-4 -left-4' :
                      index === 2 ? '-top-4 -left-4' :
                      '-bottom-4 -right-4'
                    } p-3 rounded-full bg-gradient-to-r ${
                      index % 4 === 0 ? 'from-blue-500/80 to-cyan-400/80' :
                      index % 4 === 1 ? 'from-purple-500/80 to-pink-400/80' :
                      index % 4 === 2 ? 'from-green-500/80 to-emerald-400/80' :
                      'from-orange-500/80 to-yellow-400/80'
                    } backdrop-blur-sm border border-white/20 shadow-lg`}
                    animate={{ 
                      y: index % 2 === 0 ? [0, -15, 0] : [0, 15, 0],
                      rotate: [0, 360]
                    }}
                    transition={{ 
                      y: { duration: 3 + index * 0.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                      rotate: { duration: 8 + index * 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }
                    }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <achievement.icon className="h-4 w-4 text-white" />
                  </motion.div>
                ))}
              </div>

              {/* Skill tags floating around */}
              <div className="absolute inset-0 pointer-events-none">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="absolute px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 rounded-full text-white/80"
                    style={{
                      left: `${Math.cos(index * Math.PI / 4) * 120 + 50}%`,
                      top: `${Math.sin(index * Math.PI / 4) * 120 + 50}%`,
                    }}
                    animate={{
                      rotate: [0, 360],
                      scale: [0.8, 1.1, 0.8],
                    }}
                    transition={{
                      rotate: { duration: 15 + index, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                      scale: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: index * 0.2 }
                    }}
                    whileHover={{ scale: 1.3, zIndex: 10 }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Enhanced Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Title with animated underline */}
            <div className="relative">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-wider ms-[15px]">
                Building the{" "}
                <motion.span
                  className="relative inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  Future
                  <motion.div
                    className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.8 }}
                  />
                </motion.span>
               
              </h3>
            </div>

            {/* Enhanced paragraphs with staggered animations */}
            {[
              "I'm a passionate Software Engineer with an insatiable hunger for innovation and excellence. With expertise in cutting-edge technologies, I specialize in crafting scalable applications that don't just meet expectations—they exceed them.",
              "My journey in software development has been fueled by curiosity, driven by challenges, and guided by a relentless pursuit of perfection. I believe in the power of clean, elegant code and the magic that happens when technology meets creativity.",
              "When I'm not architecting the next big thing, you'll find me diving deep into emerging technologies, mentoring fellow developers, or contributing to open-source projects that shape the future of our industry."
            ].map((text, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                className="relative group"
              >
                <motion.div
                  className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <p className="text-slate-300 leading-relaxed text-lg font-light pl-6 group-hover:text-white transition-colors duration-300">
                  {text}
                </p>
              </motion.div>
            ))}

            {/* Enhanced CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="pt-8"
            >
              <motion.button
                className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-semibold text-lg overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full"
                  transition={{ duration: 0.6 }}
                />
                <span className="relative flex items-center gap-3">
                  <Zap className="h-5 w-5" />
                  Let's Create Magic Together
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Numbers That Tell My{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Story
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -10,
                  rotateY: 10,
                  rotateX: 10
                }}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
                className={`relative text-center p-8 rounded-3xl backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group cursor-pointer transition-all duration-500 ${
                  activeCard === index ? 'border-white/30' : ''
                }`}
                style={{
                  background: `linear-gradient(135deg, ${stat.bgColor.split(' ')[1]}, ${stat.bgColor.split(' ')[3]})`
                }}
              >
                {/* Animated background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-20`}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Floating particles */}
                {activeCard === index && (
                  <>
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`absolute w-1 h-1 bg-gradient-to-r ${stat.color} rounded-full`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ 
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                          x: [0, Math.random() * 100 - 50],
                          y: [0, Math.random() * 100 - 50]
                        }}
                        transition={{ 
                          duration: 2,
                          delay: i * 0.1,
                          repeat: Number.POSITIVE_INFINITY
                        }}
                        style={{
                          left: '50%',
                          top: '50%'
                        }}
                      />
                    ))}
                  </>
                )}

                <motion.div
                  className={`relative h-16 w-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.8 }}
                >
                  <stat.icon className="h-8 w-8 text-white" />
                </motion.div>
                
                <motion.div
                  className={`text-4xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}
                  animate={activeCard === index ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {stat.value}
                </motion.div>
                
                <div className="text-slate-300 font-medium text-sm leading-tight">
                  {stat.label}
                </div>

                {/* Glow effect */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 blur-xl`}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}