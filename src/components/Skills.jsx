import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import { skillGroups } from '../data/portfolioData'

function Skills() {
  return (
    <section id="skills">
      <SectionLabel>Skills</SectionLabel>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className={`rounded-2xl border p-5 ${
              idx % 2 === 0 ? 'border-ink/15 bg-white/75' : 'border-pine/20 bg-pine/5'
            }`}
          >
            <h3 className="mb-4 text-xl font-semibold">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-ink/15 bg-white/70 px-2.5 py-1 text-xs text-ink/85 transition hover:-translate-y-0.5 hover:bg-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
