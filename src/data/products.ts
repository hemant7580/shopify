import type { Product } from '../types'

/** Files in `public/images/` (see `npm run download-images`). */
const asset = (filename: string) => `/images/${filename}`

export const products: Product[] = [
  {
    id: 'p1',
    title: 'Fjell Merino Crew',
    handle: 'fjell-merino-crew',
    description:
      'A mid-weight merino crewneck engineered for daily wear and travel. Naturally thermoregulating fibers keep you comfortable from morning commute to evening wind-down. Ribbed cuffs and hem hold their shape wash after wash.',
    descriptionAiNote:
      'Copy refined for clarity: emphasizes year-round merino performance and low-maintenance care—ideal for your premium essentials positioning.',
    price: 118,
    compareAtPrice: 145,
    sku: 'VDN-KNT-FJEL-M',
    inventory: 42,
    vendor: 'VERDEN Knit Atelier',
    tags: ['merino', 'layering', 'travel', 'bestseller'],
    collectionHandles: ['knitwear', 'essentials', 'bestsellers'],
    images: [asset('p1-0.jpg'), asset('p1-1.jpg'), asset('p1-2.jpg')],
    variants: {
      size: [
        { id: 's', name: 'Size', option: 'S' },
        { id: 'm', name: 'Size', option: 'M' },
        { id: 'l', name: 'Size', option: 'L' },
        { id: 'xl', name: 'Size', option: 'XL' },
      ],
      color: [
        { id: 'oat', name: 'Color', option: 'Oat' },
        { id: 'charcoal', name: 'Color', option: 'Charcoal' },
        { id: 'ink', name: 'Color', option: 'Ink' },
      ],
    },
    shippingSnippet: 'Ships in 1–2 business days. Free returns within 30 days.',
    seo: {
      title: 'Fjell Merino Crew | VERDEN',
      description:
        'Premium merino crewneck sweater—soft, breathable, and tailored for modern layering. Shop VERDEN.',
    },
    label: 'bestseller',
    subscriptionDiscountPercent: 10,
    reviews: [
      {
        id: 'r1',
        author: 'Elena M.',
        rating: 5,
        title: 'Worth every penny',
        body: 'Fabric feels substantial without bulk. Wears like something twice the price.',
        date: '2026-02-12',
        verified: true,
      },
      {
        id: 'r2',
        author: 'James K.',
        rating: 5,
        title: 'Perfect travel layer',
        body: 'Packed this for two weeks in Copenhagen. No odor, minimal wrinkling.',
        date: '2026-01-28',
        verified: true,
      },
    ],
  },
  {
    id: 'p2',
    title: 'Nord Shell Jacket',
    handle: 'nord-shell-jacket',
    description:
      'Fully taped seams and a breathable membrane make the Nord Shell the jacket you reach for when weather turns. Streamlined silhouette with articulated sleeves—built for cycling commutes and weekend hikes alike.',
    descriptionAiNote:
      'Suggested section: “Designed for movement” with icon row—reinforces technical credibility without clutter.',
    price: 289,
    compareAtPrice: 340,
    sku: 'VDN-OUT-NORD-M',
    inventory: 18,
    vendor: 'VERDEN Technical',
    tags: ['waterproof', 'outerwear', 'commute'],
    collectionHandles: ['outerwear', 'new-arrivals', 'bestsellers'],
    images: [asset('p2-0.jpg'), asset('p2-1.jpg'), asset('p2-2.jpg')],
    variants: {
      size: [
        { id: 's', name: 'Size', option: 'S' },
        { id: 'm', name: 'Size', option: 'M' },
        { id: 'l', name: 'Size', option: 'L' },
        { id: 'xl', name: 'Size', option: 'XL' },
      ],
      color: [
        { id: 'slate', name: 'Color', option: 'Slate' },
        { id: 'forest', name: 'Color', option: 'Forest' },
      ],
    },
    shippingSnippet: 'Oversized box shipping—compact fold for easy try-on at home.',
    seo: {
      title: 'Nord Shell Waterproof Jacket | VERDEN',
      description:
        'Technical shell with taped seams and clean Nordic lines. Weather protection that still looks at home in the city.',
    },
    label: 'new',
    bogoEligible: false,
    subscriptionDiscountPercent: 0,
    reviews: [
      {
        id: 'r3',
        author: 'Priya S.',
        rating: 5,
        title: 'Finally—technical that looks good',
        body: 'Hood sits right, zippers are smooth, and I do not look like I am hiking on the subway.',
        date: '2026-03-01',
        verified: true,
      },
    ],
  },
  {
    id: 'p3',
    title: 'Linen Workshirt',
    handle: 'linen-workshirt',
    description:
      'Portuguese-woven linen with a softened hand-feel. Corozo buttons and a relaxed camp collar bridge workweek polish and weekend ease.',
    price: 98,
    compareAtPrice: null,
    sku: 'VDN-SHR-LN-WHT-M',
    inventory: 55,
    vendor: 'VERDEN Shirting',
    tags: ['linen', 'summer', 'layering'],
    collectionHandles: ['essentials', 'new-arrivals'],
    images: [asset('p3-0.jpg'), asset('p3-1.jpg')],
    variants: {
      size: [
        { id: 's', name: 'Size', option: 'S' },
        { id: 'm', name: 'Size', option: 'M' },
        { id: 'l', name: 'Size', option: 'L' },
      ],
      color: [
        { id: 'natural', name: 'Color', option: 'Natural' },
        { id: 'indigo', name: 'Color', option: 'Indigo' },
      ],
    },
    shippingSnippet: 'Standard parcel. Linen may soften further with wear—embrace the patina.',
    seo: {
      title: 'Linen Workshirt | VERDEN',
      description: 'Relaxed linen overshirt with corozo buttons. Breathable layers for warm months.',
    },
    label: null,
    reviews: [
      {
        id: 'r4',
        author: 'Marcus T.',
        rating: 4,
        title: 'Great drape',
        body: 'Indigo color is rich. Sized up for a looser fit—exactly what I wanted.',
        date: '2026-02-20',
        verified: true,
      },
    ],
  },
  {
    id: 'p4',
    title: 'Stride Wool Trouser',
    handle: 'stride-wool-trouser',
    description:
      'Italian-milled wool blend with a touch of stretch. Pressed crease, internal grip waistband, and blind hems deliver tailoring cues without stiffness.',
    price: 198,
    compareAtPrice: 228,
    sku: 'VDN-PNT-STR-32',
    inventory: 27,
    vendor: 'VERDEN Tailoring Co.',
    tags: ['wool', 'tailored', 'office'],
    collectionHandles: ['essentials', 'bestsellers'],
    images: [asset('p4-0.jpg'), asset('p4-1.jpg')],
    variants: {
      size: [
        { id: '30', name: 'Waist', option: '30' },
        { id: '32', name: 'Waist', option: '32' },
        { id: '34', name: 'Waist', option: '34' },
        { id: '36', name: 'Waist', option: '36' },
      ],
      color: [
        { id: 'graphite', name: 'Color', option: 'Graphite' },
        { id: 'camel', name: 'Color', option: 'Camel' },
      ],
    },
    shippingSnippet: 'Hemming available post-purchase—contact care for measurements.',
    seo: {
      title: 'Stride Wool Trouser | VERDEN',
      description: 'Stretch wool trousers with a clean taper. Office-to-evening versatility.',
    },
    label: 'sale',
    bogoEligible: true,
    reviews: [
      {
        id: 'r5',
        author: 'Olivia R.',
        rating: 5,
        title: 'Finally trousers that move',
        body: 'The internal grip keeps shirts tucked. Subtle stretch saves long days.',
        date: '2026-01-15',
        verified: true,
      },
    ],
  },
  {
    id: 'p5',
    title: 'Sølv Cashmere Scarf',
    handle: 'solv-cashmere-scarf',
    description:
      'Two-ply Mongolian cashmere in a substantial width. Feather-light warmth with a brushed finish that layers effortlessly under coats.',
    price: 132,
    compareAtPrice: 155,
    sku: 'VDN-ACC-SOLV-1',
    inventory: 64,
    vendor: 'VERDEN Accessories',
    tags: ['cashmere', 'gift', 'winter'],
    collectionHandles: ['accessories', 'bestsellers'],
    images: [asset('p5-0.jpg'), asset('p5-1.jpg')],
    variants: {
      color: [
        { id: 'moss', name: 'Color', option: 'Moss' },
        { id: 'ivory', name: 'Color', option: 'Ivory' },
        { id: 'black', name: 'Color', option: 'Black' },
      ],
    },
    shippingSnippet: 'Gift-ready packaging available—add note at checkout.',
    seo: {
      title: 'Sølv Cashmere Scarf | VERDEN',
      description: 'Luxurious two-ply cashmere scarf. A thoughtful gift or personal cold-weather staple.',
    },
    label: 'sale',
    bogoEligible: true,
    reviews: [
      {
        id: 'r6',
        author: 'Daniel H.',
        rating: 5,
        title: 'Soft without shedding',
        body: 'No fuzz on my coat collars. Color is exactly as shown.',
        date: '2026-02-08',
        verified: true,
      },
    ],
  },
  {
    id: 'p6',
    title: 'Heimdall Leather Belt',
    handle: 'heimdall-leather-belt',
    description:
      'Full-grain vegetable-tanned leather with a minimal matte buckle. 32mm width—proportionate with denim or tailored trousers.',
    price: 78,
    compareAtPrice: null,
    sku: 'VDN-ACC-BLT-H32',
    inventory: 88,
    vendor: 'VERDEN Leatherworks',
    tags: ['leather', 'accessories', 'daily'],
    collectionHandles: ['accessories', 'essentials'],
    images: [asset('p6-0.jpg'), asset('p6-1.jpg')],
    variants: {
      size: [
        { id: '30', name: 'Size', option: '30"' },
        { id: '32', name: 'Size', option: '32"' },
        { id: '34', name: 'Size', option: '34"' },
        { id: '36', name: 'Size', option: '36"' },
      ],
      color: [
        { id: 'cognac', name: 'Color', option: 'Cognac' },
        { id: 'black', name: 'Color', option: 'Black' },
      ],
    },
    shippingSnippet: 'Leather will darken naturally with wear—condition lightly once per season.',
    seo: {
      title: 'Heimdall Leather Belt | VERDEN',
      description: 'Vegetable-tanned leather belt with understated hardware. Built to age beautifully.',
    },
    label: null,
    reviews: [
      {
        id: 'r7',
        author: 'Alex P.',
        rating: 4,
        title: 'Solid everyday belt',
        body: 'Buckle is low-profile—no logo flex. Break-in took about a week.',
        date: '2025-12-02',
        verified: true,
      },
    ],
  },
  {
    id: 'p7',
    title: 'Aurora Rib Beanie',
    handle: 'aurora-rib-beanie',
    description:
      'Extra-fine merino rib knit with a folded cuff. Snug without pressure points—deep enough for full ear coverage.',
    price: 48,
    compareAtPrice: 58,
    sku: 'VDN-ACC-AUR-1',
    inventory: 120,
    vendor: 'VERDEN Knit Atelier',
    tags: ['winter', 'merino', 'cold'],
    collectionHandles: ['accessories', 'knitwear', 'new-arrivals'],
    images: [asset('p7-0.jpg'), asset('p7-1.jpg')],
    variants: {
      color: [
        { id: 'walnut', name: 'Color', option: 'Walnut' },
        { id: 'fog', name: 'Color', option: 'Fog' },
      ],
    },
    shippingSnippet: 'Lightweight parcel—ideal add-on for free shipping thresholds.',
    seo: {
      title: 'Aurora Rib Beanie | VERDEN',
      description: 'Merino rib beanie for crisp days. Soft, warm, and packable.',
    },
    label: 'new',
    reviews: [
      {
        id: 'r8',
        author: 'Nina L.',
        rating: 5,
        title: 'No itch',
        body: 'Sensitive skin and I can wear this all day. Fog color goes with everything.',
        date: '2026-03-10',
        verified: true,
      },
    ],
  },
  {
    id: 'p8',
    title: 'Daily Organic Tee 2-Pack',
    handle: 'daily-organic-tee-2pack',
    description:
      'Two mid-weight organic cotton tees in complementary neutrals. Reinforced collar, straight hem, and a fit that sits between slim and relaxed.',
    price: 72,
    compareAtPrice: 88,
    sku: 'VDN-ESS-TEE2-M',
    inventory: 200,
    vendor: 'VERDEN Essentials',
    tags: ['organic', 'basics', 'bundle'],
    collectionHandles: ['essentials', 'bestsellers'],
    images: [asset('p8-0.jpg'), asset('p8-1.jpg')],
    variants: {
      size: [
        { id: 's', name: 'Size', option: 'S' },
        { id: 'm', name: 'Size', option: 'M' },
        { id: 'l', name: 'Size', option: 'L' },
        { id: 'xl', name: 'Size', option: 'XL' },
      ],
      color: [
        { id: 'mix1', name: 'Pack', option: 'White / Coal' },
        { id: 'mix2', name: 'Pack', option: 'Oat / Ink' },
      ],
    },
    shippingSnippet: 'Bundle saves materials—ships in one recyclable mailer.',
    seo: {
      title: 'Daily Organic Tee 2-Pack | VERDEN',
      description: 'Two organic cotton tees—wardrobe foundation with upgraded fabric and fit.',
    },
    label: 'bundle',
    bundleWith: [{ productId: 'p6' }],
    subscriptionDiscountPercent: 10,
    reviews: [
      {
        id: 'r9',
        author: 'Chris W.',
        rating: 5,
        title: 'Replaced my old multipacks',
        body: 'Collar holds its shape after months of washing. Great base layer under the merino crew.',
        date: '2026-02-01',
        verified: true,
      },
    ],
  },
]

export function getProductByHandle(handle: string) {
  return products.find((p) => p.handle === handle)
}

export function getProductsByCollection(handle: string) {
  return products.filter((p) => p.collectionHandles.includes(handle))
}
