import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppliedDiscount, CartLine } from '../types'
import { products } from '../data/products'
import { parseDiscountCode } from '../data/discountCodes'

const FREE_SHIPPING_THRESHOLD = 150
const STANDARD_SHIPPING = 12

function randomId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export interface CartTotals {
  subtotal: number
  discountAmount: number
  shipping: number
  total: number
  shippingLabel: string
}

interface StoreState {
  cart: CartLine[]
  appliedDiscount: AppliedDiscount | null
  addToCart: (
    productId: string,
    opts: {
      variantLabel: string
      quantity: number
      priceOverride?: number
    },
  ) => void
  updateQuantity: (lineId: string, quantity: number) => void
  removeLine: (lineId: string) => void
  applyDiscountCode: (code: string) => { ok: boolean; message: string }
  clearDiscount: () => void
  getTotals: () => CartTotals
  announcementDismissed: boolean
  dismissAnnouncement: () => void
}

const StoreContext = createContext<StoreState | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem('verden_cart')
      return raw ? (JSON.parse(raw) as CartLine[]) : []
    } catch {
      return []
    }
  })
  const [appliedDiscount, setAppliedDiscount] = useState<AppliedDiscount | null>(
    () => {
      try {
        const raw = localStorage.getItem('verden_discount')
        return raw ? (JSON.parse(raw) as AppliedDiscount) : null
      } catch {
        return null
      }
    },
  )
  const [announcementDismissed, setAnnouncementDismissed] = useState(() => {
    return sessionStorage.getItem('verden_ann_dismissed') === '1'
  })

  const addToCart = useCallback(
    (
      productId: string,
      opts: { variantLabel: string; quantity: number; priceOverride?: number },
    ) => {
      const p = products.find((x) => x.id === productId)
      if (!p || p.inventory <= 0) return
      const price = opts.priceOverride ?? p.price
      const image = p.images[0] ?? ''
      setCart((prev) => {
        const match = prev.find(
          (l) => l.productId === productId && l.variantLabel === opts.variantLabel,
        )
        let next: CartLine[]
        if (match) {
          next = prev.map((l) =>
            l.id === match.id
              ? {
                  ...l,
                  quantity: Math.min(l.quantity + opts.quantity, p.inventory),
                }
              : l,
          )
        } else {
          next = [
            ...prev,
            {
              id: randomId(),
              productId,
              title: p.title,
              variantLabel: opts.variantLabel,
              price,
              quantity: opts.quantity,
              image,
              sku: p.sku,
            },
          ]
        }
        localStorage.setItem('verden_cart', JSON.stringify(next))
        return next
      })
    },
    [],
  )

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    setCart((prev) => {
      const line = prev.find((l) => l.id === lineId)
      const p = line ? products.find((x) => x.id === line.productId) : null
      const max = p?.inventory ?? quantity
      const q = Math.max(0, Math.min(quantity, max))
      const next =
        q === 0 ? prev.filter((l) => l.id !== lineId) : prev.map((l) => (l.id === lineId ? { ...l, quantity: q } : l))
      localStorage.setItem('verden_cart', JSON.stringify(next))
      return next
    })
  }, [])

  const removeLine = useCallback((lineId: string) => {
    setCart((prev) => {
      const next = prev.filter((l) => l.id !== lineId)
      localStorage.setItem('verden_cart', JSON.stringify(next))
      return next
    })
  }, [])

  const applyDiscountCode = useCallback((code: string) => {
    const d = parseDiscountCode(code)
    if (!d) return { ok: false, message: 'That code is not valid.' }
    setAppliedDiscount(d)
    localStorage.setItem('verden_discount', JSON.stringify(d))
    return { ok: true, message: d.label }
  }, [])

  const clearDiscount = useCallback(() => {
    setAppliedDiscount(null)
    localStorage.removeItem('verden_discount')
  }, [])

  const getTotals = useCallback((): CartTotals => {
    const rawSubtotal = cart.reduce((s, l) => s + l.price * l.quantity, 0)

    let bogoSavings = 0
    if (appliedDiscount?.type === 'bogo') {
      const units: number[] = []
      for (const line of cart) {
        const p = products.find((x) => x.id === line.productId)
        if (!p?.bogoEligible) continue
        for (let i = 0; i < line.quantity; i++) units.push(line.price)
      }
      units.sort((a, b) => b - a)
      for (let i = 1; i < units.length; i += 2) bogoSavings += units[i] * 0.5
    }

    const afterBogo = rawSubtotal - bogoSavings
    let promoSavings = 0
    if (appliedDiscount?.type === 'percent') {
      promoSavings = afterBogo * (appliedDiscount.value / 100)
    } else if (appliedDiscount?.type === 'fixed') {
      promoSavings = Math.min(appliedDiscount.value, afterBogo)
    }
    const afterPromo =
      appliedDiscount?.type === 'percent' || appliedDiscount?.type === 'fixed'
        ? Math.max(0, afterBogo - promoSavings)
        : afterBogo

    let shipping = STANDARD_SHIPPING
    let shippingLabel = `Standard shipping — $${STANDARD_SHIPPING}`
    if (afterPromo >= FREE_SHIPPING_THRESHOLD || appliedDiscount?.type === 'free_shipping') {
      shipping = 0
      shippingLabel =
        appliedDiscount?.type === 'free_shipping'
          ? 'Free shipping (promo code)'
          : 'Complimentary — orders over $150'
    }

    const total = afterPromo + shipping
    const discountAmount = bogoSavings + promoSavings

    return {
      subtotal: rawSubtotal,
      discountAmount,
      shipping,
      total,
      shippingLabel,
    }
  }, [cart, appliedDiscount])

  const dismissAnnouncement = useCallback(() => {
    sessionStorage.setItem('verden_ann_dismissed', '1')
    setAnnouncementDismissed(true)
  }, [])

  const value = useMemo(
    () => ({
      cart,
      appliedDiscount,
      addToCart,
      updateQuantity,
      removeLine,
      applyDiscountCode,
      clearDiscount,
      getTotals,
      announcementDismissed,
      dismissAnnouncement,
    }),
    [
      cart,
      appliedDiscount,
      addToCart,
      updateQuantity,
      removeLine,
      applyDiscountCode,
      clearDiscount,
      getTotals,
      announcementDismissed,
      dismissAnnouncement,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore requires StoreProvider')
  return ctx
}
