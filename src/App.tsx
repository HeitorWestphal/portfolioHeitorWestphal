import { useMouseGlow } from './hooks/useMouseGlow'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Company from './components/Company'
import Achievements from './components/Achievements'
import Contact from './components/Contact'

export default function App() {
  useMouseGlow()

  return (
    <div className="relative min-h-screen bg-background text-white overflow-x-hidden">
      {/* Global overlays */}
      <div id="cursor-glow" className="cursor-glow hidden md:block" />
      <div className="scanlines" />
      <div className="noise-overlay" />

      <Nav />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Company />
        <Achievements />
        <Contact />
      </main>
    </div>
  )
}
