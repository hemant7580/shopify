import { useState } from 'react'
import { BRAND } from '../data/brand'

export function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="font-heading text-4xl text-secondary">Contact</h1>
      <p className="mt-4 text-secondary-muted">
        Care hours: Mon–Fri, 9–5 CET. We aim to reply within one business day.
      </p>
      <p className="mt-2 text-sm text-secondary-muted">
        Email us directly at{' '}
        <a className="text-accent hover:underline" href={`mailto:${BRAND.email}`}>
          {BRAND.email}
        </a>
        .
      </p>
      <form
        className="mt-10 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          setSent(true)
        }}
      >
        <div>
          <label className="text-xs uppercase text-secondary-muted" htmlFor="c-name">
            Name
          </label>
          <input
            id="c-name"
            required
            className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs uppercase text-secondary-muted" htmlFor="c-email">
            Email
          </label>
          <input
            id="c-email"
            required
            type="email"
            className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-xs uppercase text-secondary-muted" htmlFor="c-msg">
            Message
          </label>
          <textarea
            id="c-msg"
            required
            rows={5}
            className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-accent px-8 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
        >
          Send message
        </button>
        {sent ? (
          <p className="text-sm text-accent">Thanks — this is a demo form; no backend attached.</p>
        ) : null}
      </form>
    </div>
  )
}
