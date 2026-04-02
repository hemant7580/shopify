import type { Product } from '../../types'

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest'

export function ShopFilters({
  query,
  onQueryChange,
  sort,
  onSortChange,
  activeTag,
  onTagChange,
  products,
}: {
  query: string
  onQueryChange: (q: string) => void
  sort: SortKey
  onSortChange: (s: SortKey) => void
  activeTag: string | null
  onTagChange: (t: string | null) => void
  products: Product[]
}) {
  const tagSet = new Set<string>()
  products.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
  const tags = Array.from(tagSet).sort()

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-secondary/10 bg-white/70 p-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="shop-search">
          Search products
        </label>
        <input
          id="shop-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search fabrics, fits, SKUs…"
          className="w-full max-w-md rounded-lg border border-secondary/15 bg-white px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onTagChange(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide ${
              !activeTag ? 'bg-secondary text-primary' : 'bg-primary text-secondary hover:bg-primary-dark'
            }`}
          >
            All
          </button>
          {tags.slice(0, 6).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onTagChange(activeTag === t ? null : t)}
              className={`rounded-full px-3 py-1 text-xs capitalize ${
                activeTag === t
                  ? 'bg-accent text-white'
                  : 'bg-primary text-secondary hover:bg-primary-dark'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-xs text-secondary-muted">
          Sort
        </label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className="rounded-lg border border-secondary/15 bg-white px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  )
}

export function filterAndSortProducts(
  products: Product[],
  query: string,
  sort: SortKey,
  tag: string | null,
): Product[] {
  let list = [...products]
  const q = query.trim().toLowerCase()
  if (q) {
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.sku.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q),
    )
  }
  if (tag) list = list.filter((p) => p.tags.includes(tag))

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  else if (sort === 'newest')
    list.sort((a, b) => (a.label === 'new' ? -1 : 0) - (b.label === 'new' ? -1 : 0))
  else
    list.sort((a, b) => {
      const score = (p: Product) =>
        (p.label === 'bestseller' ? 2 : 0) + (p.label === 'new' ? 1 : 0)
      return score(b) - score(a)
    })

  return list
}
