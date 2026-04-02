import { useMemo, useState } from 'react'
import type { ProductReview } from '../../types'

function Stars({ n }: { n: number }) {
  return (
    <span className="text-accent" aria-label={`${n} out of 5 stars`}>
      {'★'.repeat(n)}
      <span className="text-secondary/20">{'★'.repeat(5 - n)}</span>
    </span>
  )
}

export function ProductReviews({
  reviews,
  productTitle,
}: {
  reviews: ProductReview[]
  productTitle: string
}) {
  const [sort, setSort] = useState<'recent' | 'highest'>('recent')
  const sorted = useMemo(() => {
    const copy = [...reviews]
    if (sort === 'highest') copy.sort((a, b) => b.rating - a.rating)
    else copy.sort((a, b) => (a.date < b.date ? 1 : -1))
    return copy
  }, [reviews, sort])

  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '—'

  return (
    <section className="border-t border-secondary/10 pt-10" aria-labelledby="reviews-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="reviews-heading" className="font-heading text-2xl text-secondary">
            Customer reviews
          </h2>
          <p className="mt-1 text-sm text-secondary-muted">
            Judge.me-style display · {productTitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-sm">
            <span className="font-medium text-secondary">{avg}</span> average · {reviews.length}{' '}
            reviews
          </p>
          <label className="text-xs text-secondary-muted">
            Sort{' '}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="ml-1 rounded border border-secondary/15 bg-white px-2 py-1 text-secondary"
            >
              <option value="recent">Most recent</option>
              <option value="highest">Highest rated</option>
            </select>
          </label>
        </div>
      </div>

      <ul className="mt-8 space-y-6">
        {sorted.map((r) => (
          <li
            key={r.id}
            className="rounded-xl border border-secondary/10 bg-white/70 p-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Stars n={r.rating} />
              {r.verified ? (
                <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-secondary-muted">
                  Verified buyer
                </span>
              ) : null}
            </div>
            <p className="mt-2 font-medium text-secondary">{r.title}</p>
            <p className="mt-1 text-sm text-secondary-muted">{r.body}</p>
            <p className="mt-3 text-xs text-secondary-muted">
              {r.author} · {r.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
