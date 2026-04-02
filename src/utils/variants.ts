import { products } from '../data/products'

export function buildVariantLabel(
  productId: string,
  selections: Record<string, string>,
): string {
  const p = products.find((x) => x.id === productId)
  if (!p) return ''
  const parts: string[] = []
  if (p.variants.size && selections.size) {
    const v = p.variants.size.find((x) => x.id === selections.size)
    if (v) parts.push(v.option)
  }
  if (p.variants.color && selections.color) {
    const v = p.variants.color.find((x) => x.id === selections.color)
    if (v) parts.push(v.option)
  }
  return parts.join(' / ') || 'One size'
}
