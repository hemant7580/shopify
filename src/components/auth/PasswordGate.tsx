import { useState, type FormEvent } from 'react'

const STORAGE_KEY = 'verden_store_unlocked'
const PASSWORD = 'Test@123'

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const [value, setValue] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  if (unlocked) return <>{children}</>

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (value === PASSWORD) {
      try {
        localStorage.setItem(STORAGE_KEY, 'true')
        if (email.trim()) {
          localStorage.setItem('verden_launch_email', email.trim())
        }
      } catch {
        /* ignore */
      }
      setUnlocked(true)
      return
    }
    setError('That password is incorrect. Please try again.')
  }

  return (
    <div className="flex min-h-screen flex-col bg-primary text-secondary">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary text-primary">
            <span className="font-heading text-2xl font-semibold">V</span>
          </div>
          <div>
            <p className="font-heading text-3xl tracking-tight md:text-4xl">VERDEN</p>
            <p className="text-sm text-secondary-muted">Opening soon</p>
          </div>
        </div>

        <div className="w-full max-w-md rounded-2xl border border-secondary/10 bg-white/60 p-8 shadow-sm backdrop-blur-sm">
          <h1 className="font-heading text-2xl text-secondary">Enter store password</h1>
          <p className="mt-2 text-sm text-secondary-muted">
            Our shop is private while we prepare the new collection. Use the password you were
            given to continue.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="store-password" className="text-xs font-medium uppercase tracking-wider text-secondary-muted">
                Password
              </label>
              <input
                id="store-password"
                type="password"
                autoComplete="current-password"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="mt-1 w-full rounded-lg border border-secondary/15 bg-white px-4 py-3 text-secondary placeholder:text-secondary-muted/50 focus:border-accent focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label htmlFor="launch-email" className="text-xs font-medium uppercase tracking-wider text-secondary-muted">
                Email (optional)
              </label>
              <input
                id="launch-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-secondary/15 bg-white px-4 py-3 text-secondary placeholder:text-secondary-muted/50 focus:border-accent focus:outline-none"
                placeholder="you@example.com"
              />
              <p className="mt-1 text-xs text-secondary-muted">
                Be first to know when we go fully public.
              </p>
            </div>

            {error ? (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-lg bg-accent py-3.5 text-sm font-medium uppercase tracking-widest text-white transition hover:bg-accent-hover"
            >
              Unlock store
            </button>
          </form>
        </div>

        <p className="mt-10 max-w-sm text-center text-xs text-secondary-muted">
          Having trouble? Contact{' '}
          <a href="mailto:hello@verden.studio" className="underline decoration-secondary/30 hover:text-accent">
            hello@verden.studio
          </a>
        </p>
      </div>
    </div>
  )
}
