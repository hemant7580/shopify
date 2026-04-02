import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { TrustBadges } from '../components/layout/TrustBadges'

export function CartPage() {
  const { cart, updateQuantity, removeLine, getTotals } = useStore()
  const totals = getTotals()
  const cartIds = new Set(cart.map((l) => l.productId))
  const upsells = products.filter((p) => !cartIds.has(p.id)).slice(0, 2)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-heading text-4xl text-secondary">Cart</h1>
      {cart.length === 0 ? (
        <div className="mt-10 rounded-xl border border-secondary/10 bg-white/70 p-10 text-center">
          <p className="text-secondary-muted">Your cart is empty.</p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-lg bg-accent px-8 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
          >
            Browse shop
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((line) => (
              <div
                key={line.id}
                className="flex gap-4 rounded-xl border border-secondary/10 bg-white/80 p-4 sm:p-5"
              >
                <img
                  src={line.image}
                  alt=""
                  className="h-28 w-24 shrink-0 rounded-lg object-cover sm:h-32 sm:w-28"
                />
                <div className="flex flex-1 flex-col">
                  <Link
                    to={`/products/${products.find((p) => p.id === line.productId)?.handle ?? ''}`}
                    className="font-medium text-secondary hover:text-accent"
                  >
                    {line.title}
                  </Link>
                  <p className="text-xs text-secondary-muted">{line.variantLabel}</p>
                  <p className="text-xs text-secondary-muted">SKU {line.sku}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                    <label className="sr-only" htmlFor={`qty-${line.id}`}>
                      Quantity for {line.title}
                    </label>
                    <input
                      id={`qty-${line.id}`}
                      type="number"
                      min={1}
                      value={line.quantity}
                      onChange={(e) => updateQuantity(line.id, Number(e.target.value))}
                      className="w-16 rounded border border-secondary/15 px-2 py-1 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      className="text-xs text-secondary-muted underline hover:text-accent"
                    >
                      Remove
                    </button>
                    <span className="ml-auto text-sm font-medium">
                      ${(line.price * line.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-dashed border-accent/40 bg-accent/5 p-6">
              <p className="text-sm font-medium text-secondary">Complete your outfit</p>
              <p className="mt-1 text-xs text-secondary-muted">Cart upsell simulation</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {upsells.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </div>

          <div className="h-fit space-y-4 rounded-xl border border-secondary/10 bg-white/80 p-6 lg:sticky lg:top-24">
            <h2 className="font-heading text-xl text-secondary">Order summary</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-secondary-muted">Subtotal</dt>
                <dd>${totals.subtotal.toFixed(2)}</dd>
              </div>
              {totals.discountAmount > 0 ? (
                <div className="flex justify-between text-accent">
                  <dt>Discounts</dt>
                  <dd>-${totals.discountAmount.toFixed(2)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between">
                <dt className="text-secondary-muted">Shipping</dt>
                <dd>{totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`}</dd>
              </div>
              <div className="flex justify-between border-t border-secondary/10 pt-3 text-base font-medium">
                <dt>Estimated total</dt>
                <dd>${totals.total.toFixed(2)}</dd>
              </div>
            </dl>
            <p className="text-xs text-secondary-muted">{totals.shippingLabel}</p>
            <TrustBadges compact />
            <Link
              to="/checkout"
              className="block w-full rounded-lg bg-accent py-3.5 text-center text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
            >
              Checkout
            </Link>
            <Link
              to="/shop"
              className="block w-full py-2 text-center text-sm text-secondary-muted hover:text-accent"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
