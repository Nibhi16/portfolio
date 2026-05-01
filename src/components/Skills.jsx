import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import { skillGroups } from '../data/portfolioData'

function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <SectionLabel>Skills</SectionLabel>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className={`rounded-2xl border p-5 ${
              idx % 2 === 0 ? 'border-ink/15 bg-white/75' : 'border-pine/20 bg-pine/5'
            }`}
          >
            <h3 className="mb-4 text-xl font-semibold">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, itemIndex) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.38, delay: itemIndex * 0.05 }}
                  className="rounded-md border border-gray-300/20 bg-gray-200/10 px-2.5 py-1 text-xs text-gray-200 transition hover:-translate-y-0.5 hover:bg-gray-200/15"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}

export default Skills
