"use client"

import { Navigation } from "@/components/navigation"
import { ScrollToTop } from "@/components/scroll-to-top"
import { Header } from "@/components/sections/header"
import { Skills } from "@/components/sections/skills"
import { About } from "@/components/sections/about"
import { Projects } from "@/components/sections/projects"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <>
      <Navigation />
      <ScrollToTop />
      <main className="min-h-screen bg-background">
        <div id="header">
          <Header />
        </div>
        <Skills />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
