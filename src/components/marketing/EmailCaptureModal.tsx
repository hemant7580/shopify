import { useEffect, useState } from 'react'

const KEY = 'verden_email_popup_seen'

export function EmailCaptureModal() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(KEY)) return
    const t = window.setTimeout(() => setOpen(true), 9000)
    return () => window.clearTimeout(t)
  }, [])

  if (!open) return null

  function close() {
    sessionStorage.setItem(KEY, '1')
    setOpen(false)
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    try {
      if (email.trim()) localStorage.setItem('verden_newsletter', email.trim())
    } catch {
      /* ignore */
    }
    setSubmitted(true)
    window.setTimeout(close, 1200)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-secondary/40 p-4 sm:items-center">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="email-popup-title"
        className="relative w-full max-w-lg rounded-2xl bg-primary p-8 shadow-2xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-4 top-4 text-2xl text-secondary-muted hover:text-secondary"
        >
          ×
        </button>
        <p id="email-popup-title" className="font-heading text-3xl text-secondary">
          Quietly curated drops
        </p>
        <p className="mt-3 text-sm text-secondary-muted">
          Join the short list for early access to small-batch releases and private archival sales.
        </p>
        {submitted ? (
          <p className="mt-6 text-sm font-medium text-accent">You are in—thank you.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 rounded-lg border border-secondary/15 bg-white px-4 py-3 text-sm focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
            >
              Subscribe
            </button>
          </form>
        )}
        <p className="mt-4 text-xs text-secondary-muted">
          AI-assisted send-time optimization may be used to reduce inbox noise.
        </p>
      </div>
    </div>
  )
}
