import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { DISCOUNT_CODES } from '../data/discountCodes'

export function CheckoutPage() {
  const { cart, getTotals, applyDiscountCode, appliedDiscount, clearDiscount } = useStore()
  const totals = getTotals()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl">Your bag is empty</h1>
        <Link to="/shop" className="mt-4 inline-block text-accent">
          Return to shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <h1 className="font-heading text-4xl text-secondary">Checkout</h1>
      <p className="mt-2 text-sm text-secondary-muted">
        UI simulation—no payment is processed. Try codes:{' '}
        <code className="rounded bg-primary-dark px-1">WELCOME15</code>,{' '}
        <code className="rounded bg-primary-dark px-1">SAVE10</code>,{' '}
        <code className="rounded bg-primary-dark px-1">FREESHIP</code>,{' '}
        <code className="rounded bg-primary-dark px-1">BOGODEAL</code> (eligible trousers &
        scarf).
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <form
          className="space-y-6 lg:col-span-3"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Order placed (simulated). Thank you for shopping VERDEN.')
          }}
        >
          <fieldset className="rounded-xl border border-secondary/10 bg-white/80 p-6">
            <legend className="font-heading px-1 text-lg text-secondary">Contact</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs uppercase text-secondary-muted" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="rounded-xl border border-secondary/10 bg-white/80 p-6">
            <legend className="font-heading px-1 text-lg text-secondary">Shipping</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs uppercase text-secondary-muted" htmlFor="first">
                  First name
                </label>
                <input
                  id="first"
                  required
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase text-secondary-muted" htmlFor="last">
                  Last name
                </label>
                <input
                  id="last"
                  required
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase text-secondary-muted" htmlFor="address">
                  Address
                </label>
                <input
                  id="address"
                  required
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase text-secondary-muted" htmlFor="city">
                  City
                </label>
                <input
                  id="city"
                  required
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-xs uppercase text-secondary-muted" htmlFor="zip">
                  Postal code
                </label>
                <input
                  id="zip"
                  required
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="rounded-xl border border-secondary/10 bg-white/80 p-6">
            <legend className="font-heading px-1 text-lg text-secondary">Payment (demo)</legend>
            <p className="mt-2 text-sm text-secondary-muted">
              Card fields are visual placeholders only—submitting simulates success.
            </p>
            <div className="mt-4 grid gap-4">
              <div>
                <label className="text-xs uppercase text-secondary-muted" htmlFor="card">
                  Card number
                </label>
                <input
                  id="card"
                  placeholder="4242 4242 4242 4242"
                  className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase text-secondary-muted" htmlFor="exp">
                    Expiry
                  </label>
                  <input
                    id="exp"
                    placeholder="MM/YY"
                    className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase text-secondary-muted" htmlFor="cvc">
                    CVC
                  </label>
                  <input
                    id="cvc"
                    placeholder="123"
                    className="mt-1 w-full rounded-lg border border-secondary/15 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-lg bg-accent py-4 text-sm font-medium uppercase tracking-widest text-white hover:bg-accent-hover"
          >
            Pay ${totals.total.toFixed(2)} (simulated)
          </button>
        </form>

        <div className="h-fit space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-secondary/10 bg-white/80 p-6">
            <h2 className="font-heading text-lg text-secondary">Discount code</h2>
            <div className="mt-3 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Code"
                className="flex-1 rounded-lg border border-secondary/15 px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  const r = applyDiscountCode(code)
                  setMsg(r.message)
                }}
                className="rounded-lg bg-secondary px-4 py-2 text-sm text-primary hover:bg-secondary-muted"
              >
                Apply
              </button>
            </div>
            {appliedDiscount ? (
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-accent">{appliedDiscount.label}</span>
                <button type="button" onClick={clearDiscount} className="text-xs underline">
                  Remove
                </button>
              </div>
            ) : null}
            {msg ? <p className="mt-2 text-xs text-secondary-muted">{msg}</p> : null}
            <details className="mt-4 text-xs text-secondary-muted">
              <summary className="cursor-pointer">Available test codes</summary>
              <ul className="mt-2 list-inside list-disc">
                {Object.keys(DISCOUNT_CODES).map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </details>
          </div>

          <div className="rounded-xl border border-secondary/10 bg-white/80 p-6">
            <h2 className="font-heading text-lg text-secondary">Order summary</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {cart.map((l) => (
                <li key={l.id} className="flex justify-between gap-2">
                  <span>
                    {l.title} × {l.quantity}
                  </span>
                  <span>${(l.price * l.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t border-secondary/10 pt-4 text-sm">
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
              <div className="flex justify-between text-base font-medium">
                <dt>Total</dt>
                <dd>${totals.total.toFixed(2)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-secondary-muted">{totals.shippingLabel}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
