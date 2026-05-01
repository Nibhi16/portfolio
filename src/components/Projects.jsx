import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import { projectData } from '../data/portfolioData'
import ProjectCard from './ProjectCard'

function Projects() {
  const handleOpenLive = (liveUrl) => {
    window.open(liveUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <SectionLabel>Projects</SectionLabel>
      <div className="mb-8 flex flex-col gap-3 md:max-w-3xl">
        <h2 className="text-3xl font-bold sm:text-4xl">builds I keep refining</h2>
        <p className="text-ink/75">
          Different domains, same intent: solve practical problems and make the systems readable.
        </p>
      </div>

      <div className="space-y-6">
        {projectData.map((project, idx) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={idx}
            onOpenLive={handleOpenLive}
          />
        ))}
      </div>
    </motion.section>
  )
}

export default Projects
