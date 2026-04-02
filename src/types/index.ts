export type ProductLabel = 'sale' | 'new' | 'bestseller' | 'bundle' | null

export interface ProductVariant {
  id: string
  name: string
  option: string
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  title: string
  body: string
  date: string
  verified: boolean
}

export interface BundleItem {
  productId: string
  variantId?: string
}

export interface Product {
  id: string
  title: string
  handle: string
  description: string
  descriptionAiNote?: string
  price: number
  compareAtPrice: number | null
  sku: string
  inventory: number
  vendor: string
  tags: string[]
  collectionHandles: string[]
  images: string[]
  variants: {
    size?: ProductVariant[]
    color?: ProductVariant[]
  }
  shippingSnippet: string
  seo: { title: string; description: string }
  label: ProductLabel
  bogoEligible?: boolean
  subscriptionDiscountPercent?: number
  bundleWith?: BundleItem[]
  reviews: ProductReview[]
}

export interface Collection {
  id: string
  title: string
  handle: string
  description: string
  image: string
  productHandles: string[]
}

export interface CartLine {
  id: string
  productId: string
  title: string
  variantLabel: string
  price: number
  quantity: number
  image: string
  sku: string
}

export type DiscountType = 'percent' | 'fixed' | 'free_shipping' | 'bogo'

export interface AppliedDiscount {
  code: string
  type: DiscountType
  value: number
  label: string
}
