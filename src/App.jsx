import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Contact from './components/Contact'

const sections = ['about', 'projects', 'skills', 'journey', 'contact']

function App() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [isCursorLarge, setIsCursorLarge] = useState(false)
  const [showCustomCursor, setShowCustomCursor] = useState(false)
  const [isNavScrolled, setIsNavScrolled] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = 'dark'
  }, [])

  useEffect(() => {
    const supportsTouch = navigator.maxTouchPoints > 0
    if (supportsTouch) {
      setShowCustomCursor(false)
      return
    }

    setShowCustomCursor(true)
    const updateCursor = (event) => setCursor({ x: event.clientX, y: event.clientY })
    const handleHoverStart = (event) => {
      if (event.target.closest('a, button')) {
        setIsCursorLarge(true)
      }
    }
    const handleHoverEnd = (event) => {
      if (event.target.closest('a, button')) {
        setIsCursorLarge(false)
      }
    }

    window.addEventListener('mousemove', updateCursor)
    document.addEventListener('mouseover', handleHoverStart)
    document.addEventListener('mouseout', handleHoverEnd)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      document.removeEventListener('mouseover', handleHoverStart)
      document.removeEventListener('mouseout', handleHoverEnd)
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsNavScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-mist text-ink transition-colors duration-500">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-50">
        <motion.div
          className="absolute -left-28 top-20 h-72 w-72 rounded-full bg-clay/50 blur-3xl"
          animate={{ x: [0, 30, -10, 0], y: [0, -20, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute right-[-4rem] top-[40%] h-80 w-80 rounded-full bg-pine/20 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
        />
      </div>
      {showCustomCursor ? (
        <motion.div
          className={`pointer-events-none fixed left-0 top-0 z-40 hidden rounded-full border border-accent/45 bg-accent/25 shadow-[0_0_26px_rgba(130,124,185,0.45)] md:block ${
            isCursorLarge ? 'h-7 w-7' : 'h-3 w-3'
          }`}
          animate={{ x: cursor.x - (isCursorLarge ? 14 : 6), y: cursor.y - (isCursorLarge ? 14 : 6) }}
          transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.35 }}
        />
      ) : null}

      <header
        className={`sticky top-0 z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 transition-all duration-300 ${
          isNavScrolled ? 'nav-frosted' : 'bg-transparent'
        }`}
      >
        <p className="text-sm font-semibold tracking-[0.24em]">NIBHI GARG</p>
        <div className="flex items-center gap-3 md:gap-4">
          {sections.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="nav-link hidden text-xs capitalize text-ink/65 transition hover:text-ink md:block"
            >
              {item}
            </a>
          ))}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-14 pt-6 md:gap-32">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </div>
  )
}

export default App
