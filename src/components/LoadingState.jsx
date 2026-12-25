export default function LoadingState({ variant = 'grid', count = 6 }) {
  if (variant === 'detail') {
    return (
      <div className="animate-pulse" role="status" aria-label="Memuat detail game">
        <div className="mb-6 h-9 w-28 rounded-lg bg-surface" />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="aspect-video w-full rounded-xl bg-surface lg:col-span-3" />
          <div className="space-y-4 lg:col-span-2">
            <div className="h-8 w-3/4 rounded bg-surface" />
            <div className="h-10 w-1/2 rounded bg-surface" />
            <div className="h-5 w-2/3 rounded bg-surface" />
            <div className="h-5 w-1/2 rounded bg-surface" />
            <div className="h-11 w-40 rounded-lg bg-surface" />
          </div>
        </div>
        <div className="mt-8 h-48 w-full rounded-xl bg-surface" />
        <span className="sr-only">Memuat...</span>
      </div>
    )
  }

  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Memuat daftar game"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-xl border border-line bg-surface">
          <div className="aspect-video w-full bg-line" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-3/4 rounded bg-line" />
            <div className="h-4 w-1/3 rounded bg-line" />
            <div className="h-6 w-1/2 rounded bg-line" />
          </div>
        </div>
      ))}
      <span className="sr-only">Memuat...</span>
    </div>
  )
}
