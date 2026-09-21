import { motion, useReducedMotion } from 'framer-motion'

const activityBars = [9, 16, 11, 20, 13, 18, 8, 15, 10, 19, 12, 17]

function LiveChartFrame({ children, label = 'Live visualization' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-gradient-to-r from-transparent via-cyan-300/[0.07] to-transparent"
            initial={{ x: '-120%' }}
            animate={{ x: '900%' }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: 'linear',
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
            animate={{ opacity: [0.25, 0.9, 0.25] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </>
      )}

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { filter: ['brightness(1)', 'brightness(1.06)', 'brightness(1)'] }
        }
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none mx-3 mb-2 flex h-7 items-end justify-between gap-3 rounded-lg border border-white/[0.06] bg-black/20 px-3 py-1.5"
      >
        <div className="flex h-full items-end gap-1">
          {activityBars.map((height, index) => (
            <motion.span
              key={`${height}-${index}`}
              className="w-1 origin-bottom rounded-full bg-gradient-to-t from-violet-500/60 to-cyan-300"
              style={{ height }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scaleY: [0.35, 1, 0.55, 0.85, 0.35],
                      opacity: [0.35, 1, 0.55, 0.9, 0.35],
                    }
              }
              transition={{
                duration: 1.5 + (index % 4) * 0.24,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.07,
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1, 1.45, 1],
                    boxShadow: [
                      '0 0 0 rgba(52,211,153,0)',
                      '0 0 12px rgba(52,211,153,0.9)',
                      '0 0 0 rgba(52,211,153,0)',
                    ],
                  }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

export default LiveChartFrame
