import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'

function Journey() {
  return (
    <motion.section
      id="journey"
      className="grid gap-6 md:grid-cols-[1fr_1.1fr]"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div>
        <SectionLabel>Experience</SectionLabel>
        <h2 className="text-3xl font-bold sm:text-4xl">Currently building, constantly learning</h2>
      </div>
      <div className="space-y-4 rounded-2xl border border-ink/15 bg-white/70 p-6">
        <p className="text-ink/80">
          I am still early in my professional journey, so most of my experience comes from building and
          shipping serious coursework and independent projects.
        </p>
        <p className="text-ink/80">
          Right now I am focused on writing better backend logic, improving model training workflows, and
          getting more deliberate about performance and maintainability.
        </p>
        <div className="rounded-xl border border-dashed border-ink/20 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-ink/55">Education</p>
          <p className="mt-2 text-base font-medium">
            B.Tech in CSE (Data Science), Bennett University
          </p>
          <p className="text-sm text-ink/70">Expected Jan 2027 · GPA 8.03/10</p>
        </div>
      </div>
    </motion.section>
  )
}

export default Journey
