import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../ui/Modal'

const badgeStyles = {
  Graduation: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  Recognition: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
  '1st Place': 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  '2nd Place': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
}

function AwardCard({ award, index }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -6, transition: { duration: 0.25 } }}
        transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="group overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] transition-colors hover:border-white/15 hover:bg-white/[0.04]"
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="block w-full text-left"
          aria-label={`View ${award.title} certificate`}
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-surface-card">
            <img
              src={award.image}
              alt={award.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
            <span
              className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                badgeStyles[award.badge] ?? badgeStyles.Recognition
              }`}
            >
              {award.badge}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {award.category}
            </p>
            <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
              {award.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-300">
              {award.organization}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {award.date} · {award.location}
            </p>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-400">
              {award.description}
            </p>
            <p className="mt-4 text-xs font-medium text-violet-300 opacity-0 transition-opacity group-hover:opacity-100">
              Click to view certificate →
            </p>
          </div>
        </button>
      </motion.article>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={award.title}
        subtitle={award.organization}
        label={award.title}
      >
        <img
          src={award.image}
          alt={award.title}
          decoding="async"
          className="w-full rounded-2xl border border-white/10 object-contain"
        />
        <p className="mt-4 text-sm leading-relaxed text-slate-400">
          {award.description}
        </p>
        <p className="mt-2 text-xs text-slate-500">
          {award.date} · {award.location}
        </p>
      </Modal>
    </>
  )
}

export default AwardCard
