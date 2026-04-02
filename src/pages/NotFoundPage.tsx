import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-32 text-center">
      <h1 className="font-heading text-4xl text-secondary">404</h1>
      <p className="mt-4 text-secondary-muted">This page does not exist.</p>
      <Link to="/" className="mt-8 inline-block text-accent hover:underline">
        Back home
      </Link>
    </div>
  )
}
