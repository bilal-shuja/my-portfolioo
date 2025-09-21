"use client"

import { motion } from "framer-motion"
import { ProjectCard } from "@/components/project-card"

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with modern UI, secure payments, and real-time inventory management. Built with Next.js and integrated with Stripe for seamless transactions.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "TypeScript", "Stripe", "Prisma", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative project management tool with real-time updates, team collaboration features, and intuitive drag-and-drop interface for enhanced productivity.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "AI-Powered Analytics Dashboard",
      description:
        "An intelligent analytics platform that provides real-time insights and predictive analytics using machine learning algorithms and beautiful data visualizations.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React", "Python", "TensorFlow", "D3.js", "FastAPI"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Social Media Platform",
      description:
        "A modern social networking application with real-time messaging, content sharing, and advanced privacy controls. Features include stories, live streaming, and community groups.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Vue.js", "Express.js", "PostgreSQL", "Redis", "AWS"],
      githubUrl: "https://github.com",
    },
    {
      title: "Cryptocurrency Tracker",
      description:
        "A comprehensive crypto portfolio tracker with real-time price updates, market analysis, and portfolio performance metrics. Includes advanced charting and alert systems.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["React Native", "Node.js", "CoinGecko API", "Chart.js"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Learning Management System",
      description:
        "An educational platform with course creation tools, interactive quizzes, progress tracking, and video streaming capabilities for online learning experiences.",
      image: "/placeholder.svg?height=300&width=400",
      technologies: ["Next.js", "Supabase", "Mux", "Stripe", "Framer Motion"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
  ]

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
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-600/20 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-purple-400/15 to-pink-600/15 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 5,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work, featuring innovative solutions and cutting-edge technologies
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
            <span className="text-muted-foreground">More projects coming soon...</span>
            <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
