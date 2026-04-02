import { Link, useParams } from 'react-router-dom'
import { policyContent, policySlugs, type PolicySlug } from '../data/policyContent'

export function PolicyPage() {
  const { slug } = useParams()
  const key = slug as PolicySlug | undefined
  const valid = key && policySlugs.includes(key)
  const doc = valid ? policyContent[key] : null

  if (!doc) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="font-heading text-2xl">Policy not found</h1>
        <Link to="/policies/shipping" className="mt-4 inline-block text-accent">
          Shipping policy
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="font-heading text-4xl text-secondary">{doc.title}</h1>
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-secondary-muted">
        {doc.body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </div>
  )
}
