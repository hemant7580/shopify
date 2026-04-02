import type { Collection } from '../types'

const C = (name: string) => `/images/${name}`

export const collections: Collection[] = [
  {
    id: 'c1',
    title: 'New Arrivals',
    handle: 'new-arrivals',
    description: 'Fresh drops in outerwear, knits, and accessories—limited first runs.',
    image: C('col-new-arrivals.jpg'),
    productHandles: ['nord-shell-jacket', 'linen-workshirt', 'aurora-rib-beanie'],
  },
  {
    id: 'c2',
    title: 'Outerwear',
    handle: 'outerwear',
    description: 'Technical shells and insulated layers built for unpredictable weather.',
    image: C('col-outerwear.jpg'),
    productHandles: ['nord-shell-jacket'],
  },
  {
    id: 'c3',
    title: 'Knitwear',
    handle: 'knitwear',
    description: 'Merino and cashmere pieces with enduring hand-feel and shape retention.',
    image: C('col-knitwear.jpg'),
    productHandles: ['fjell-merino-crew', 'aurora-rib-beanie'],
  },
  {
    id: 'c4',
    title: 'Accessories',
    handle: 'accessories',
    description: 'Belts, scarves, and cold-weather accents to complete the look.',
    image: C('col-accessories.jpg'),
    productHandles: ['solv-cashmere-scarf', 'heimdall-leather-belt', 'aurora-rib-beanie'],
  },
  {
    id: 'c5',
    title: 'Essentials',
    handle: 'essentials',
    description: 'Foundation pieces you will reset your wardrobe around.',
    image: C('col-essentials.jpg'),
    productHandles: [
      'fjell-merino-crew',
      'linen-workshirt',
      'stride-wool-trouser',
      'heimdall-leather-belt',
      'daily-organic-tee-2pack',
    ],
  },
  {
    id: 'c6',
    title: 'Bestsellers',
    handle: 'bestsellers',
    description: 'Customer favorites with consistent five-star feedback.',
    image: C('col-bestsellers.jpg'),
    productHandles: [
      'fjell-merino-crew',
      'nord-shell-jacket',
      'stride-wool-trouser',
      'solv-cashmere-scarf',
      'daily-organic-tee-2pack',
    ],
  },
]

export function getCollectionByHandle(handle: string) {
  return collections.find((c) => c.handle === handle)
}
