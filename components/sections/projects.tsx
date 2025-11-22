// "use client"

// import { motion } from "framer-motion"
// import { ProjectCard } from "@/components/project-card"

// export function Projects() {
//   const projects = [
//     {
//       title: "E-Commerce Platform",
//       description:
//         "A full-stack e-commerce solution with modern UI, secure payments, and real-time inventory management. Built with Next.js and integrated with Stripe for seamless transactions.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["Next.js", "TypeScript", "Stripe", "Prisma", "Tailwind CSS"],
//       githubUrl: "https://github.com",
//       liveUrl: "https://example.com",
//     },
//     {
//       title: "Task Management App",
//       description:
//         "A collaborative project management tool with real-time updates, team collaboration features, and intuitive drag-and-drop interface for enhanced productivity.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
//       githubUrl: "https://github.com",
//       liveUrl: "https://example.com",
//     },
//     {
//       title: "AI-Powered Analytics Dashboard",
//       description:
//         "An intelligent analytics platform that provides real-time insights and predictive analytics using machine learning algorithms and beautiful data visualizations.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["React", "Python", "TensorFlow", "D3.js", "FastAPI"],
//       githubUrl: "https://github.com",
//       liveUrl: "https://example.com",
//     },
//     {
//       title: "Social Media Platform",
//       description:
//         "A modern social networking application with real-time messaging, content sharing, and advanced privacy controls. Features include stories, live streaming, and community groups.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["Vue.js", "Express.js", "PostgreSQL", "Redis", "AWS"],
//       githubUrl: "https://github.com",
//     },
//     {
//       title: "Cryptocurrency Tracker",
//       description:
//         "A comprehensive crypto portfolio tracker with real-time price updates, market analysis, and portfolio performance metrics. Includes advanced charting and alert systems.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["React Native", "Node.js", "CoinGecko API", "Chart.js"],
//       githubUrl: "https://github.com",
//       liveUrl: "https://example.com",
//     },
//     {
//       title: "Learning Management System",
//       description:
//         "An educational platform with course creation tools, interactive quizzes, progress tracking, and video streaming capabilities for online learning experiences.",
//       image: "/placeholder.svg?height=300&width=400",
//       technologies: ["Next.js", "Supabase", "Mux", "Stripe", "Framer Motion"],
//       githubUrl: "https://github.com",
//       liveUrl: "https://example.com",
//     },
//   ]

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       },
//     },
//   }

//   return (
//     <section id="projects" className="py-20 px-4 relative overflow-hidden">
//       {/* Background elements */}
//       <div className="absolute inset-0 opacity-30">
//         <motion.div
//           className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-blue-400/20 to-purple-600/20 blur-3xl"
//           animate={{
//             x: [0, 50, 0],
//             y: [0, -30, 0],
//             scale: [1, 1.1, 1],
//           }}
//           transition={{
//             duration: 15,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//           }}
//         />
//         <motion.div
//           className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-purple-400/15 to-pink-600/15 blur-3xl"
//           animate={{
//             x: [0, -40, 0],
//             y: [0, 40, 0],
//             scale: [1, 0.9, 1],
//           }}
//           transition={{
//             duration: 20,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "easeInOut",
//             delay: 5,
//           }}
//         />
//       </div>

//       <div className="max-w-7xl mx-auto relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Featured Projects
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             A showcase of my recent work, featuring innovative solutions and cutting-edge technologies
//           </p>
//         </motion.div>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
//         >
//           {projects.map((project, index) => (
//             <ProjectCard
//               key={project.title}
//               title={project.title}
//               description={project.description}
//               image={project.image}
//               technologies={project.technologies}
//               githubUrl={project.githubUrl}
//               liveUrl={project.liveUrl}
//               delay={index * 0.1}
//             />
//           ))}
//         </motion.div>

//         {/* Call to action */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.8, delay: 0.5 }}
//           className="text-center mt-16"
//         >
//           <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
//             <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
//             <span className="text-muted-foreground">More projects coming soon...</span>
//             <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }


"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

interface ProjectData {
  title: string
  description: string
  image: string
  technologies: string[]
  highlights?: string[]
  githubUrl?: string
  liveUrl?: string
}

function ProjectCard({
  title,
  description,
  image,
  technologies,
  highlights,
  githubUrl,
  liveUrl,
  delay = 0,
}: ProjectData & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
    >
      <Card className="overflow-hidden h-full flex flex-col bg-card/50 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all">
        {/* Project Image */}
        <div className="relative w-full h-48 overflow-hidden bg-muted">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col gap-4">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-foreground line-clamp-2">{title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
          </div>

          {/* Highlights */}
          {highlights && highlights.length > 0 && (
            <div className="space-y-1">
              {highlights.slice(0, 2).map((highlight, idx) => (
                <p key={idx} className="text-xs text-muted-foreground flex gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{highlight}</span>
                </p>
              ))}
            </div>
          )}

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/10">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="inline-block px-3 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          {(githubUrl || liveUrl) && (
            <div className="flex gap-3 pt-4">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors text-sm font-medium text-center"
                >
                  GitHub
                </a>
              )}
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors text-sm font-medium text-center"
                >
                  Live
                </a>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}

export function Projects() {
  const projects: ProjectData[] = [
    {
      title: "NurCycle – Women's Health & Wellness Platform",
      description:
        "A faith-conscious women's health app focused on period, pregnancy, and wellness tracking. Features facial recognition & liveness detection for secure female-only access, multi-language support (11+ languages), integrated Stripe subscriptions, and comprehensive compliance modules.",
      image: "/womens-health-app.jpg",
      technologies: ["React", "Stripe", "Facial Recognition", "Multi-language", "Security"],
      highlights: [
        "Facial recognition & liveness detection for female-only access",
        "Implemented 11+ language support for global accessibility",
        "Integrated Stripe subscriptions for monetization",
        "Enhanced UX with secure login, password recovery, and compliance modules",
      ],
    },
    {
      title: "LinkOn – Social Media Platform",
      description:
        "A dynamic social media platform elevating user experience through advanced features and seamless interactions. Built with dynamic pages, real-time courses, custom themes, and responsive image grid layouts for optimal engagement.",
      image: "/social-media-platform.jpg",
      technologies: ["React", "Google Sign-in", "Dynamic Pages", "Node.js", "Responsive Design"],
      highlights: [
        "Built LinkOn social media platform with dynamic pages, real-time courses, and content explorer",
        "Added Google Sign-in for seamless user authentication and onboarding",
        "Enhanced interactivity with post reactions, customizable themes, and responsive image grid layout",
      ],
    },
    {
      title: "Therapist Management System (Admin Dashboard)",
      description:
        "Comprehensive admin dashboard for therapist management focused on client management and booking. Features dynamic therapist profiles, filtration and search capabilities, and detailed analytics with React Apex Charts for performance visualization.",
      image: "/therapist-dashboard.jpg",
      technologies: ["React", "Bootstrap", "Apex Charts", "Admin Dashboard", "Analytics"],
      highlights: [
        "Client management with filtration and profile updates using React & Bootstrap",
        "Booking system with dynamic updates and status management",
        "Comprehensive therapist profiles with reviews, ratings, schedules, and income statistics via Apex Charts",
      ],
    },
    {
      title: "Trading Application (Admin Dashboard)",
      description:
        "Web-based financial application with focus on user management and trading transactions. Implements admin hierarchy, structured financial sections, and comprehensive transaction tracking for efficient financial operations.",
      image: "/trading-dashboard.jpg",
      technologies: ["HTML", "CSS", "Bootstrap", "React", "Financial Systems"],
      highlights: [
        "Developed web-based financial application with admin hierarchy and user management",
        "Structured sections: User, Member, Packages, Deposits, Withdrawals, Promotions, and more",
        "Integrated third-party OTP and notification services for secure financial transactions",
      ],
    },
    {
      title: "Content Writing – Website + Dashboard",
      description:
        "Dual-platform solution for content creation and management. Website enables spreadsheet-based content uploading and user profile management, while dashboard provides efficient writer assignment and content control systems.",
      image: "/content-management-system.jpg",
      technologies: ["React", "Dashboard", "Content Management", "Spreadsheet Integration", "Profiles"],
      highlights: [
        "Spreadsheet-driven content creation for the website with user profile management",
        "Designed and deployed user profile and order placement sections",
        "Efficiently managed writers and their assignments with comprehensive content oversight and FAQ control",
      ],
    },
    {
      title: "Restaurant Management System (Admin Dashboard)",
      description:
        "Full-stack admin dashboard for restaurant operations focusing on order processing and inventory management. Built with React frontend and PHP backend, featuring dynamic order processing, invoice generation, and comprehensive food item tracking.",
      image: "/restaurant-management-system.jpg",
      technologies: ["React", "PHP", "MySQL", "Admin Dashboard", "Order Processing"],
      highlights: [
        "Built using React (frontend) and PHP (server-side) with MySQL database",
        "Implemented order processing and invoice generation functionalities",
        "Managed food items including updates, deletions, and maintained records with delivery, dine-in, and take-away search filters",
      ],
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
            A showcase of my real-world work, featuring innovative solutions and cutting-edge technologies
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
              highlights={project.highlights}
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
            <span className="text-muted-foreground">Actively working on new projects...</span>
            <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
