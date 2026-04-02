import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductByHandle, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { buildVariantLabel } from '../utils/variants'
import { ProductReviews } from '../components/product/ProductReviews'
import { TrustBadges } from '../components/layout/TrustBadges'
import type { Product } from '../types'

export function ProductPage() {
  const { handle } = useParams()
  const product = handle ? getProductByHandle(handle) : undefined
  const { addToCart } = useStore()
  const [qty, setQty] = useState(1)
  const [subscribe, setSubscribe] = useState(false)
  const [imgIdx, setImgIdx] = useState(0)
  const [stickyVisible, setStickyVisible] = useState(false)

  const [sel, setSel] = useState<Record<string, string>>({})
  useEffect(() => {
    if (!product) return
    const s: Record<string, string> = {}
    if (product.variants.size?.[0]) s.size = product.variants.size[0].id
    if (product.variants.color?.[0]) s.color = product.variants.color[0].id
    setSel(s)
  }, [product])

  useEffect(() => {
    const el = document.getElementById('product-main-cta')
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => setStickyVisible(!e?.isIntersecting),
      { threshold: 0 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [product])

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-accent">
          Continue shopping
        </Link>
      </div>
    )
  }

  const detail = product

  const variantLabel = buildVariantLabel(detail.id, sel)
  const bundleSuggestion = detail.bundleWith
    ?.map((b) => products.find((x) => x.id === b.productId))
    .filter(Boolean) as Product[]

  const displayPrice =
    subscribe && detail.subscriptionDiscountPercent
      ? detail.price * (1 - detail.subscriptionDiscountPercent / 100)
      : detail.price

  function handleAdd() {
    addToCart(detail.id, {
      variantLabel,
      quantity: qty,
      priceOverride: subscribe ? displayPrice : undefined,
    })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav className="text-xs text-secondary-muted">
        <Link to="/" className="hover:text-accent">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-accent">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-secondary">{detail.title}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-xl bg-primary-dark">
            <img
              src={detail.images[imgIdx]}
              alt={detail.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {detail.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setImgIdx(i)}
                className={`h-16 w-14 shrink-0 overflow-hidden rounded-lg border-2 ${
                  i === imgIdx ? 'border-accent' : 'border-transparent'
                }`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="text-xs uppercase tracking-widest text-secondary-muted">{detail.vendor}</p>
          <h1 className="font-heading mt-2 text-4xl text-secondary">{detail.title}</h1>
          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-medium">${displayPrice.toFixed(0)}</span>
            {subscribe && detail.subscriptionDiscountPercent ? (
              <span className="text-sm text-secondary-muted line-through">${detail.price}</span>
            ) : detail.compareAtPrice ? (
              <span className="text-sm text-secondary-muted line-through">
                ${detail.compareAtPrice}
              </span>
            ) : null}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-secondary-muted">{detail.description}</p>
          {detail.descriptionAiNote ? (
            <p className="mt-3 rounded-lg border border-dashed border-accent/30 bg-accent/5 p-3 text-xs text-secondary-muted">
              <span className="font-semibold text-accent">AI layout note · </span>
              {detail.descriptionAiNote}
            </p>
          ) : null}

          <dl className="mt-6 grid gap-2 text-xs text-secondary-muted">
            <div className="flex justify-between gap-4 border-b border-secondary/10 py-2">
              <dt>SKU</dt>
              <dd className="text-secondary">{detail.sku}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-secondary/10 py-2">
              <dt>Inventory</dt>
              <dd className="text-secondary">{detail.inventory} available</dd>
            </div>
            <div className="flex justify-between gap-4 py-2">
              <dt>Shipping</dt>
              <dd className="max-w-[60%] text-right text-secondary">{detail.shippingSnippet}</dd>
            </div>
          </dl>

          <div className="mt-8 space-y-6">
            {detail.variants.size ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary-muted">
                  Size
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {detail.variants.size!.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSel((s) => ({ ...s, size: v.id }))}
                      className={`min-w-[3rem] rounded-lg border px-3 py-2 text-sm ${
                        sel.size === v.id
                          ? 'border-accent bg-accent/10 text-secondary'
                          : 'border-secondary/15 hover:border-accent'
                      }`}
                    >
                      {v.option}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {detail.variants.color ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary-muted">
                  {detail.variants.color[0]?.name === 'Pack' ? 'Pack' : 'Color'}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {detail.variants.color.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSel((s) => ({ ...s, color: v.id }))}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        sel.color === v.id
                          ? 'border-accent bg-accent/10 text-secondary'
                          : 'border-secondary/15 hover:border-accent'
                      }`}
                    >
                      {v.option}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {detail.subscriptionDiscountPercent ? (
            <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-xl border border-secondary/15 bg-white/80 p-4">
              <input
                type="checkbox"
                checked={subscribe}
                onChange={(e) => setSubscribe(e.target.checked)}
                className="mt-1 accent-accent"
              />
              <span className="text-sm text-secondary">
                <span className="font-medium">Subscribe & save {detail.subscriptionDiscountPercent}%</span>
                <span className="mt-1 block text-secondary-muted">
                  Simulated subscription—deliveries every 60 days, skip or cancel anytime.
                </span>
              </span>
            </label>
          ) : null}

          {bundleSuggestion?.length ? (
            <div className="mt-8 rounded-xl border border-accent/30 bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Complete the bundle
              </p>
              <p className="mt-2 text-sm text-secondary-muted">
                Customers often pair this with:
              </p>
              <ul className="mt-3 space-y-2">
                {bundleSuggestion.map((bp) => (
                  <li key={bp.id}>
                    <Link
                      to={`/products/${bp.handle}`}
                      className="text-sm font-medium text-secondary hover:text-accent"
                    >
                      + {bp.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <label className="sr-only" htmlFor="qty">
              Quantity
            </label>
            <input
              id="qty"
              type="number"
              min={1}
              max={detail.inventory}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 rounded-lg border border-secondary/15 bg-white px-3 py-3 text-center text-sm"
            />
            <div id="product-main-cta" className="flex flex-1 flex-wrap gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="min-w-[200px] flex-1 rounded-lg bg-accent py-3.5 text-sm font-medium uppercase tracking-widest text-white hover:bg-accent-hover"
              >
                Add to cart
              </button>
              <Link
                to="/cart"
                className="rounded-lg border border-secondary/20 px-6 py-3.5 text-center text-sm font-medium hover:border-accent"
              >
                View cart
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <TrustBadges compact />
          </div>

          <div className="mt-6 text-xs text-secondary-muted">
            <p className="font-medium text-secondary">SEO preview</p>
            <p className="mt-1">
              <span className="text-secondary">{detail.seo.title}</span> — {detail.seo.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <ProductReviews reviews={detail.reviews} productTitle={detail.title} />
      </div>

      {stickyVisible ? (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-secondary/10 bg-primary/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-secondary-muted">Sticky add to cart</p>
              <p className="font-heading text-lg text-secondary">{detail.title}</p>
              <p className="text-xs text-secondary-muted">{variantLabel}</p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
            >
              Add · ${displayPrice.toFixed(0)}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
