import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className="grid gap-10 pt-8 md:grid-cols-[1.3fr_0.7fr] md:items-end">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="mb-3 text-sm tracking-[0.2em] text-ink/60">software engineer + ai/ml builder</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
          I like building tools that do real work, not just look impressive in screenshots.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">
          I am Nibhi Garg, a CS undergrad focused on data science. My work usually sits where product
          thinking meets systems and machine learning: practical web apps, privacy-aware ML, and clean APIs.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="rotate-[-2deg] rounded-2xl border border-ink/20 bg-white/70 p-6 shadow-float backdrop-blur"
      >
        <p className="text-sm text-ink/65">Current focus</p>
        <p className="mt-2 text-2xl font-semibold">Scalable apps + responsible ML workflows</p>
        <p className="mt-4 text-sm leading-relaxed text-ink/75">
          Mostly working with React, FastAPI, and TensorFlow while tightening fundamentals in systems,
          databases, and algorithms.
        </p>
      </motion.div>
    </section>
  )
}

export default Hero
