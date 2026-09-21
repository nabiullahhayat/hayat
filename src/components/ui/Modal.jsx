import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0.22 } },
}

const panelVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    filter: 'blur(12px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 26,
      mass: 0.85,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    filter: 'blur(8px)',
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
}

const contentVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.12, duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

function Modal({ isOpen, onClose, title, subtitle, label, children }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden p-4 sm:p-6"
        >
          <motion.button
            type="button"
            aria-label={`Close ${label || 'dialog'}`}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />

          <motion.div
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label={label || title}
            className="relative z-10 flex max-h-[calc(100svh-2rem)] w-full max-w-3xl min-h-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/12 bg-surface-elevated/95 shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_80px_rgba(34,211,238,0.12)] backdrop-blur-xl sm:max-h-[calc(100svh-3rem)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl"
            />

            <div className="relative flex shrink-0 items-center justify-between border-b border-white/8 px-5 py-4">
              <div className="min-w-0 pr-4">
                <h3 className="truncate font-bold text-white">{title}</h3>
                {subtitle && (
                  <p className="truncate text-sm text-slate-400">{subtitle}</p>
                )}
              </div>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close"
                whileHover={{ rotate: 90, scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                ✕
              </motion.button>
            </div>

            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6"
            >
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default Modal
