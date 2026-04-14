import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import { projectData } from '../data/portfolioData'

function Projects() {
  return (
    <section id="projects">
      <SectionLabel>Projects</SectionLabel>
      <div className="mb-8 flex flex-col gap-3 md:max-w-3xl">
        <h2 className="text-3xl font-bold sm:text-4xl">builds I keep refining</h2>
        <p className="text-ink/75">
          Different domains, same intent: solve practical problems and make the systems readable.
        </p>
      </div>

      <div className="space-y-6">
        {projectData.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className={`rounded-2xl border border-ink/15 p-6 shadow-float ${
              project.layout === 'wide'
                ? 'md:ml-0 md:mr-20 bg-white/80'
                : 'md:ml-20 md:mr-0 bg-ink/[0.03]'
            }`}
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <span className="text-sm text-ink/60">{project.period}</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.18em] text-ink/55">Problem</p>
                <p className="text-sm text-ink/80">{project.problem}</p>
              </div>
              <div className="md:col-span-2">
                <p className="mb-1 text-xs uppercase tracking-[0.18em] text-ink/55">Approach</p>
                <p className="text-sm text-ink/80">{project.approach}</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span key={item} className="rounded-full bg-ink/10 px-3 py-1 text-xs font-medium">
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
