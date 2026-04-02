/**
 * Downloads clothing / fashion photos into public/images.
 * Uses Unsplash CDN (attribution in site footer is recommended for production).
 * Re-run: npm run download-images
 */
import { createWriteStream } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { get } from 'node:https'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const outDir = join(__dirname, '..', 'public', 'images')

/** Verified 200 OK — apparel & fashion photography */
function unsplash(id, w, h = null) {
  const q = new URLSearchParams({
    ixlib: 'rb-4.1.0',
    auto: 'format',
    fit: 'crop',
    w: String(w),
    q: '85',
  })
  if (h) q.set('h', String(h))
  return `https://images.unsplash.com/${id}?${q}`
}

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

const downloads = [
  ['hero-home.jpg', unsplash('photo-1469334031218-e382a71b716b', 2400, 1600)],
  ['about-studio.jpg', unsplash('photo-1512436991641-6745cdb1723f', 1200, 1500)],
  ['col-new-arrivals.jpg', unsplash('photo-1551028719-00167b16eac5', 1200, 900)],
  ['col-outerwear.jpg', unsplash('photo-1591047139829-d91aecb6caea', 1200, 900)],
  ['col-knitwear.jpg', unsplash('photo-1601924994987-69e26d50dc26', 1200, 900)],
  ['col-accessories.jpg', unsplash('photo-1576871337622-98d48d1cf531', 1200, 900)],
  ['col-essentials.jpg', unsplash('photo-1521572163474-6864f9cf17ab', 1200, 900)],
  ['col-bestsellers.jpg', unsplash('photo-1490481651871-ab68de25d43d', 1200, 900)],
  // p1 Fjell Merino — knits, sweaters
  ['p1-0.jpg', unsplash('photo-1617127365659-c47fa864d8bc', 900, 1125)],
  ['p1-1.jpg', unsplash('photo-1594938298603-c8148c4dae35', 900, 1125)],
  ['p1-2.jpg', unsplash('photo-1539533018447-63fcce2678e3', 900, 1125)],
  // p2 Nord Shell — jackets, technical outerwear
  ['p2-0.jpg', unsplash('photo-1591047139829-d91aecb6caea', 900, 1125)],
  ['p2-1.jpg', unsplash('photo-1558171813-4c088753af8f', 900, 1125)],
  ['p2-2.jpg', unsplash('photo-1475180098004-ca77a66827be', 900, 1125)],
  // p3 Linen workshirt
  ['p3-0.jpg', unsplash('photo-1620799140188-3b2a02fd9a77', 900, 1125)],
  ['p3-1.jpg', unsplash('photo-1618354691373-d851c5c3a990', 900, 1125)],
  // p4 Wool trouser / tailored
  ['p4-0.jpg', unsplash('photo-1507679799987-c73779587ccf', 900, 1125)],
  ['p4-1.jpg', unsplash('photo-1529626455594-4ff0802cfb7e', 900, 1125)],
  // p5 Cashmere scarf / soft accessories
  ['p5-0.jpg', unsplash('photo-1601924994987-69e26d50dc26', 900, 1125)],
  ['p5-1.jpg', unsplash('photo-1553062407-98eeb64c6a62', 900, 1125)],
  // p6 Leather belt
  ['p6-0.jpg', unsplash('photo-1558171813-4c088753af8f', 900, 1125)],
  ['p6-1.jpg', unsplash('photo-1445205170230-053b83016050', 900, 1125)],
  // p7 Beanie / cold-weather knit
  ['p7-0.jpg', unsplash('photo-1602810318383-e386cc2a3ccf', 900, 1125)],
  ['p7-1.jpg', unsplash('photo-1576871337622-98d48d1cf531', 900, 1125)],
  // p8 Organic tees
  ['p8-0.jpg', unsplash('photo-1521572163474-6864f9cf17ab', 900, 1125)],
  ['p8-1.jpg', unsplash('photo-1551028719-00167b16eac5', 900, 1125)],
]

function fetchToFile(url, dest) {
  return new Promise((resolve, reject) => {
    const req = get(
      url,
      {
        headers: { Accept: 'image/*', 'User-Agent': UA },
      },
      (res) => {
        if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 307) {
          const loc = res.headers.location
          res.resume()
          if (!loc) return reject(new Error('Redirect without location'))
          return resolve(
            fetchToFile(loc.startsWith('http') ? loc : new URL(loc, url).href, dest),
          )
        }
        if (res.statusCode !== 200) {
          res.resume()
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`))
        }
        const file = createWriteStream(dest)
        res.pipe(file)
        file.on('finish', () => file.close(resolve))
        file.on('error', reject)
      },
    )
    req.on('error', reject)
  })
}

await mkdir(outDir, { recursive: true })
for (const [name, url] of downloads) {
  const dest = join(outDir, name)
  process.stdout.write(`${name}… `)
  try {
    await fetchToFile(url, dest)
    console.log('ok')
  } catch (e) {
    console.log('FAIL', e.message)
    process.exitCode = 1
  }
}
