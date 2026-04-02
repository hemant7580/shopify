import { Link } from 'react-router-dom'
import type { Product } from '../../types'

function labelStyle(label: Product['label']) {
  if (!label) return null
  const map = {
    sale: 'bg-accent text-white',
    new: 'bg-secondary text-primary',
    bestseller: 'bg-secondary/90 text-primary',
    bundle: 'border border-accent text-accent',
  }
  const text = {
    sale: 'Sale',
    new: 'New',
    bestseller: 'Bestseller',
    bundle: 'Bundle',
  }
  return (
    <span
      className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${map[label]}`}
    >
      {text[label]}
    </span>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0]
  return (
    <Link
      to={`/products/${product.handle}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-secondary/10 bg-white/80 transition hover:shadow-md"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-primary-dark">
        {labelStyle(product.label)}
        <img
          src={img}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wider text-secondary-muted">{product.vendor}</p>
        <h3 className="font-heading mt-1 text-lg text-secondary group-hover:text-accent">
          {product.title}
        </h3>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="text-sm font-medium">${product.price}</span>
          {product.compareAtPrice ? (
            <span className="text-xs text-secondary-muted line-through">
              ${product.compareAtPrice}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  )
}
