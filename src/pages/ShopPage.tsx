import { useState } from 'react'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import {
  ShopFilters,
  filterAndSortProducts,
  type SortKey,
} from '../components/product/ShopFilters'

export function ShopPage() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortKey>('featured')
  const [tag, setTag] = useState<string | null>(null)
  const list = filterAndSortProducts(products, query, sort, tag)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-heading text-4xl text-secondary">Shop all</h1>
      <p className="mt-3 max-w-2xl text-secondary-muted">
        Filter by tag, search like Shopify Search & Discovery, and sort by price or newness—all
        running client-side on our catalog JSON.
      </p>
      <div className="mt-8">
        <ShopFilters
          products={products}
          query={query}
          onQueryChange={setQuery}
          sort={sort}
          onSortChange={setSort}
          activeTag={tag}
          onTagChange={setTag}
        />
      </div>
      <p className="mt-6 text-sm text-secondary-muted">{list.length} products</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mt-12 text-center text-secondary-muted">No matches—try clearing filters.</p>
      ) : null}
    </div>
  )
}
