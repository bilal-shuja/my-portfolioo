"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  delay?: number
}

export function ProjectCard({
  title,
  description,
  image,
  technologies,
  githubUrl,
  liveUrl,
  delay = 0,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl bg-card/30 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-500 shadow-xl hover:shadow-2xl">
        {/* Project Image */}
        <div className="relative h-48 overflow-hidden">
          <motion.img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
          />

          {/* Glassy overlay on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
          />

          {/* Action buttons overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
          >
            {githubUrl && (
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/30"
                onClick={() => window.open(githubUrl, "_blank")}
              >
                <Github className="h-4 w-4 mr-2" />
                Code
              </Button>
            )}
            {liveUrl && (
              <Button
                size="sm"
                className="bg-blue-600/80 backdrop-blur-sm hover:bg-blue-600"
                onClick={() => window.open(liveUrl, "_blank")}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </Button>
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <motion.h3
            className="text-xl font-semibold mb-3 text-foreground group-hover:text-blue-300 transition-colors duration-300"
            whileHover={{ x: 5 }}
          >
            {title}
          </motion.h3>

          <p className="text-muted-foreground text-sm leading-relaxed mb-4">{description}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: delay + 0.1 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
              >
                <Badge
                  variant="secondary"
                  className="bg-white/10 backdrop-blur-sm border-white/20 text-foreground hover:bg-white/20 transition-colors duration-200"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Glassy border effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)",
            backgroundSize: "200% 200%",
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>
    </motion.div>
  )
}
