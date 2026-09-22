import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../ui/Modal'
import { ExternalLink, Github } from '../ui/Icons'

const statusStyles = {
  Completed: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'In Progress': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
}

function ProjectCard({ project, index }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -6, transition: { duration: 0.25 } }}
        transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className="group flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] transition-colors hover:border-white/15 hover:bg-white/[0.04]"
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="block w-full flex-1 text-left"
          aria-label={`View ${project.name} details`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-surface-card">
            <img
              src={project.image}
              alt={project.name}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {project.featured && (
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Featured
                </span>
              )}
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  statusStyles[project.status] ?? statusStyles.Completed
                }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {project.category} · {project.date}
            </p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-white sm:text-xl">
              {project.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
              {project.tagline}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-400"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-500">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>
            <p className="mt-4 text-xs font-medium text-violet-300 opacity-0 transition-opacity group-hover:opacity-100">
              Click to view details →
            </p>
          </div>
        </button>
      </motion.article>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={project.name}
        subtitle={`${project.role} · ${project.date}`}
        label={project.name}
      >
        <img
          src={project.image}
          alt={project.name}
          decoding="async"
          className="w-full rounded-2xl border border-white/10 object-contain"
        />
        <p className="mt-4 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Key Features
          </p>
          <ul className="mt-3 space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Technologies
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </Modal>
    </>
  )
}

export default ProjectCard
