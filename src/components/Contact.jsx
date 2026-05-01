import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'

function Contact() {
  return (
    <motion.section
      id="contact"
      className="pb-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="rounded-3xl border border-ink/20 bg-ink p-8 text-mist md:p-10">
        <SectionLabel className="border-mist/30 text-mist/80">Contact</SectionLabel>
        <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          If you are building something useful, I would love to hear about it.
        </h2>
        <p className="mt-4 text-mist/80">gargnibhi@gmail.com · +91 9343894195</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="https://github.com/Nibhi16"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-mist/30 px-4 py-2 text-sm transition hover:bg-mist hover:text-ink"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/nibhigarg"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-mist/30 px-4 py-2 text-sm transition hover:bg-mist hover:text-ink"
          >
            LinkedIn
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-mist/30 px-4 py-2 text-sm transition hover:bg-mist hover:text-ink"
          >
            Resume ↗
          </a>
          <a
            href="/resume.pdf"
            download="Nibhi_Garg_Resume.pdf"
            className="rounded-full border border-mist/30 px-4 py-2 text-sm transition hover:bg-mist hover:text-ink"
          >
            Download ↓
          </a>
        </div>
      </div>
    </motion.section>
  )
}

export default Contact
