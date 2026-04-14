import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'

function About() {
  return (
    <section id="about" className="grid gap-8 md:grid-cols-[0.95fr_1.05fr]">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <SectionLabel>About</SectionLabel>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
          I prefer clarity over complexity.
        </h2>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="space-y-4 text-ink/80"
      >
        <p>
          I am currently pursuing B.Tech CSE (Data Science) at Bennett University, and I enjoy projects
          where software design and data-driven thinking have to work together.
        </p>
        <p>
          My usual approach is simple: understand the user problem first, then make the architecture small
          and robust before adding features. It helps me move fast without creating chaos later.
        </p>
        <p>
          Coursework in DSA, OS, DBMS, AI, and ML shaped the way I build things, but hands-on project work
          is where most of my learning really happened.
        </p>
      </motion.div>
    </section>
  )
}

export default About
