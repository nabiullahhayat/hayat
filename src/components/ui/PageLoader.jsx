function PageLoader() {
  return (
    <div
      className="flex min-h-[60svh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-cyan-400" />
        <span className="text-sm text-slate-400">Loading page…</span>
      </div>
    </div>
  )
}

export default PageLoader
