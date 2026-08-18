import { useEffect } from "react"
import About from "./components/About"
import Activities from "./components/Activities"
import Contact from "./components/Contact"
import Education from "./components/Education"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects"
import Skills from "./components/Skills"

export default function App() {
  // On first load, the browser tries to jump to any #hash in the URL before
  // React has rendered the sections, so it lands nowhere. Once mounted, find
  // the target section ourselves and jump to it (no animation, matching what
  // the browser would have done natively).
  useEffect(() => {
    if (!window.location.hash) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: "auto", block: "start" })
  }, [])

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
