import { useState } from 'react'

export function TrackOrderPage() {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<string | null>(null)

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="font-heading text-4xl text-secondary">Track your order</h1>
      <p className="mt-3 text-sm text-secondary-muted">
        Enter your order number (e.g. VD-10024) to see a simulated status.
      </p>
      <form
        className="mt-8 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          if (!code.trim()) {
            setResult(null)
            return
          }
          setResult(
            `Order ${code.trim()}: Packed — handed to carrier. Estimated delivery Apr 6–8 (demo data).`,
          )
        }}
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Order number"
          className="w-full rounded-lg border border-secondary/15 px-3 py-3 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-accent py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
        >
          Track
        </button>
      </form>
      {result ? <p className="mt-6 rounded-lg border border-secondary/10 bg-white/80 p-4 text-sm">{result}</p> : null}
    </div>
  )
}
