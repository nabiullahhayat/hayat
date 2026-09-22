const activityBars = [9, 16, 11, 20, 13, 18, 8, 15, 10, 19, 12, 17]

function LiveChartFrame({ children, label = 'Live visualization' }) {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      {children}

      <div
        aria-hidden="true"
        className="pointer-events-none mx-3 mb-2 flex h-7 items-end justify-between gap-3 rounded-lg border border-white/[0.06] bg-black/20 px-3 py-1.5"
      >
        <div className="flex h-full items-end gap-1">
          {activityBars.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="chart-activity-bar w-1 origin-bottom rounded-full bg-gradient-to-t from-violet-500/60 to-cyan-300"
              style={{
                height,
                animationDelay: `${index * 0.12}s`,
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="chart-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

export default LiveChartFrame
