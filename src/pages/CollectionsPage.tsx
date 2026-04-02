import { Link } from 'react-router-dom'
import { collections } from '../data/collections'

export function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-heading text-4xl text-secondary">Collections</h1>
      <p className="mt-3 max-w-2xl text-secondary-muted">
        Logical groupings mirror how we&apos;d merchandise a Shopify store—each collection pulls
        from shared product handles.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link
            key={c.id}
            to={`/collections/${c.handle}`}
            className="group overflow-hidden rounded-2xl border border-secondary/10 bg-white/80 shadow-sm transition hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={c.image}
                alt=""
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h2 className="font-heading text-2xl text-secondary group-hover:text-accent">
                {c.title}
              </h2>
              <p className="mt-2 text-sm text-secondary-muted">{c.description}</p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wider text-accent">
                Shop collection →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
