"use client"

import { motion } from "framer-motion"
import { SkillCard } from "@/components/skill-card"
import { AnimatedBeam } from "@/components/animated-beam"
import { Atom } from "lucide-react";

export function Skills() {
const skills = [
  {
    icon: "⚛️",
    title: "React & Next.js",
    description: "Building performant web apps with React, React Query, and Next.js, including SSR and modern state management",
  },
  {
    icon: "🖥️",
    title: "Frontend Development",
    description: "Crafting responsive UIs with HTML, CSS, JavaScript, Bootstrap 5, Tailwind CSS, and React Bootstrap",
  },
  {
    icon: "📦",
    title: "Electron.js",
    description: "Developing cross-platform desktop applications using Electron.js",
  },
  {
    icon: "🔧",
    title: "API & Integration",
    description: "Integrating REST APIs, third-party services, Google/Outlook/SMTP Auth, and OTP flows with Postman-tested endpoints",
  },
  {
    icon: "💳",
    title: "Payments",
    description: "Implementing secure Stripe payment integration for subscription and checkout flows",
  },
  {
    icon: "🗄️",
    title: "Backend & Database",
    description: "Building with PHP, MySQL, Supabase, and MVC architecture for reliable data management",
  },
  {
    icon: "☁️",
    title: "Deployment & Cloud",
    description: "Deploying apps on cPanel, Netlify, Vercel, and Heroku with modern CI/CD workflows",
  },
  {
    icon: "🛠️",
    title: "Developer Tools",
    description: "Proficient with GitHub, Postman, Visual Studio Code, and debugging/testing tools",
  },
  {
    icon: "📅",
    title: "Libraries & Utilities",
    description: "Hands-on with Moment.js, Quill, and other libraries for productivity and UI enhancements",
  },
];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      {/* Background beams */}
      <div className="absolute inset-0 opacity-30">
        <AnimatedBeam
          className="top-1/4 left-0 w-1/3 h-32"
          delay={0.5}
          duration={4}
          gradientStartColor="#3b82f6"
          gradientStopColor="#8b5cf6"
        />
        <AnimatedBeam
          className="top-1/2 right-0 w-1/2 h-24"
          delay={1}
          duration={5}
          gradientStartColor="#ec4899"
          gradientStopColor="#06b6d4"
        />
        <AnimatedBeam
          className="bottom-1/4 left-1/4 w-2/3 h-20"
          delay={1.5}
          duration={6}
          gradientStartColor="#8b5cf6"
          gradientStopColor="#3b82f6"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks I use to build exceptional digital experiences
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.title}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Interactive connection lines */}
        <div className="relative mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-sm text-muted-foreground">Always learning and evolving</span>
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
