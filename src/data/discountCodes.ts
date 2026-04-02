import type { AppliedDiscount, DiscountType } from '../types'

export const DISCOUNT_CODES: Record<
  string,
  { type: DiscountType; value: number; label: string }
> = {
  WELCOME15: { type: 'percent', value: 15, label: '15% off your order' },
  SAVE10: { type: 'fixed', value: 10, label: '$10 off your order' },
  FREESHIP: { type: 'free_shipping', value: 0, label: 'Free standard shipping' },
  BOGODEAL: { type: 'bogo', value: 0, label: 'Buy one eligible item, get second 50% off' },
}

export function parseDiscountCode(code: string): AppliedDiscount | null {
  const upper = code.trim().toUpperCase()
  const def = DISCOUNT_CODES[upper]
  if (!def) return null
  return { code: upper, type: def.type, value: def.value, label: def.label }
}
