'use client'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black px-6 text-center">
      <h2 className="text-xl font-medium text-white">Something went wrong</h2>
      <p className="text-sm text-white/60">
        We couldn&apos;t load the hero content. Please try again.
      </p>
      <button
        onClick={reset}
        className="rounded-full border border-white/20 px-6 py-2 text-sm text-white transition-colors hover:bg-white/10"
      >
        Try again
      </button>
    </div>
  )
}