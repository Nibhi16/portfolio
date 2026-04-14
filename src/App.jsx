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
  const [theme, setTheme] = useState('light')
  const [cursor, setCursor] = useState({ x: 0, y: 0 })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const updateCursor = (event) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', updateCursor)
    return () => window.removeEventListener('mousemove', updateCursor)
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
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-40 hidden h-5 w-5 rounded-full border border-accent/40 bg-accent/20 md:block"
        animate={{ x: cursor.x - 10, y: cursor.y - 10 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30, mass: 0.2 }}
      />

      <header className="sticky top-0 z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 backdrop-blur">
        <p className="text-sm font-semibold tracking-[0.24em]">NIBHI GARG</p>
        <div className="flex items-center gap-3">
          {sections.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hidden text-xs capitalize text-ink/65 transition hover:text-ink md:block"
            >
              {item}
            </a>
          ))}
          <button
            type="button"
            aria-label="Toggle theme"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            className="rounded-full border border-ink/15 px-3 py-1 text-xs transition hover:border-ink/40"
          >
            {theme === 'light' ? 'night mode' : 'day mode'}
          </button>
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
