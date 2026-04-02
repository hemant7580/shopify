import { Link, useParams } from 'react-router-dom'
import { getCollectionByHandle } from '../data/collections'
import { getProductByHandle, products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'

export function CollectionDetailPage() {
  const { handle } = useParams()
  const c = handle ? getCollectionByHandle(handle) : undefined
  if (!c) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl">Collection not found</h1>
        <Link to="/collections" className="mt-4 inline-block text-accent">
          All collections
        </Link>
      </div>
    )
  }
  const prods = c.productHandles
    .map((h) => getProductByHandle(h))
    .filter(Boolean)
  const rest = products.filter((p) => !c.productHandles.includes(p.handle))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav className="text-xs text-secondary-muted">
        <Link to="/collections" className="hover:text-accent">
          Collections
        </Link>
        <span className="mx-2">/</span>
        <span>{c.title}</span>
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-2xl">
          <img src={c.image} alt="" className="aspect-[4/3] w-full object-cover" />
        </div>
        <div>
          <h1 className="font-heading text-4xl text-secondary">{c.title}</h1>
          <p className="mt-4 text-secondary-muted">{c.description}</p>
          <p className="mt-4 text-sm text-secondary-muted">
            {prods.length} products assigned · Handles: {c.productHandles.join(', ')}
          </p>
        </div>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {prods.map((p) => (
          <ProductCard key={p!.id} product={p!} />
        ))}
      </div>
      <div className="mt-16 border-t border-secondary/10 pt-12">
        <h2 className="font-heading text-2xl text-secondary">You may also like</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rest.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  )
}
