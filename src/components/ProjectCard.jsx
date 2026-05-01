import { useEffect, useMemo, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

function ProjectCard({ project, index, onOpenLive }) {
  const [enableParallax, setEnableParallax] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 16, mass: 0.45 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 16, mass: 0.45 })

  const rotateX = useTransform(smoothY, [-16, 16], [5, -5])
  const rotateY = useTransform(smoothX, [-16, 16], [-5, 5])

  useEffect(() => {
    const touchEnabled = navigator.maxTouchPoints > 0
    setEnableParallax(!touchEnabled && window.innerWidth >= 768)
  }, [])

  const cardVariants = useMemo(
    () => ({
      hidden: {
        opacity: 0,
        y: 60,
        rotateX: 10,
      },
      visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
          duration: 0.62,
          ease: 'easeOut',
          delay: index * 0.15,
        },
      },
    }),
    [index],
  )

  const handleMouseMove = (event) => {
    if (!enableParallax) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    mouseX.set((x / rect.width) * 18)
    mouseY.set((y / rect.height) * 18)
  }

  const resetTilt = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.22 }}
      style={enableParallax ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      whileHover={{ scale: enableParallax ? 1.04 : 1.02 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`group rounded-2xl border border-ink/15 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition duration-300 hover:border-transparent hover:shadow-[0_0_0_1px_rgba(130,124,185,0.68),0_24px_60px_rgba(0,0,0,0.3)] ${
        project.layout === 'wide' ? 'md:ml-0 md:mr-20 bg-white/80' : 'md:ml-20 md:mr-0 bg-ink/[0.03]'
      }`}
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold">{project.title}</h3>
          <p className="max-w-xl text-sm text-ink/75">{project.summary}</p>
        </div>
        <span className="text-sm text-ink/65">{project.period}</span>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <p className="mb-1 text-xs uppercase tracking-[0.18em] text-ink/60">Problem</p>
          <p className="text-sm text-ink/80">{project.problem}</p>
        </div>
        <div className="md:col-span-2">
          <p className="mb-1 text-xs uppercase tracking-[0.18em] text-ink/60">Approach</p>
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
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="group/button inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-ink/50 hover:bg-ink/5"
        >
          GitHub
          <span className="inline-block transition-transform duration-200 group-hover/button:translate-x-0.5">
            ↗
          </span>
        </a>
        {project.live ? (
          <button
            type="button"
            onClick={() => onOpenLive(project.live)}
            className="group/button inline-flex items-center gap-1.5 rounded-full border border-pine/30 bg-pine/10 px-4 py-1.5 text-sm font-medium text-pine transition hover:-translate-y-0.5 hover:bg-pine/20"
          >
            Live
            <span className="inline-block transition-transform duration-200 group-hover/button:translate-x-0.5">
              ↗
            </span>
          </button>
        ) : null}
        {project.apiDocs ? (
          <a
            href={project.apiDocs}
            target="_blank"
            rel="noreferrer"
            className="group/button inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-ink/50 hover:bg-ink/5"
          >
            API Docs
            <span className="inline-block transition-transform duration-200 group-hover/button:translate-x-0.5">
              ↗
            </span>
          </a>
        ) : null}
      </div>
    </motion.article>
  )
}

export default ProjectCard
