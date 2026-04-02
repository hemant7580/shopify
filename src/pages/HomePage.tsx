import { Link } from 'react-router-dom'
import { collections } from '../data/collections'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { TrustBadges } from '../components/layout/TrustBadges'
import { HeroSlider, type HeroSlide } from '../components/home/HeroSlider'

const heroSlides: HeroSlide[] = [
  {
    id: 'hero-1',
    image: '/images/hero-home.jpg',
    imageLabel: 'Outdoor fashion — layered coats and neutral tones',
    eyebrow: 'Spring / Summer 26',
    title: 'Wardrobe foundations with Nordic restraint',
    description:
      'Technical outerwear, merino knits, and honest tailoring—cut for real movement, not showroom stillness. Small batches. No excess packaging drama.',
    primaryTo: '/shop',
    primaryLabel: 'Shop the edit',
    secondaryTo: '/collections',
    secondaryLabel: 'View collections',
  },
  {
    id: 'hero-2',
    image: '/images/col-outerwear.jpg',
    imageLabel: 'Technical jackets and shells on display',
    eyebrow: 'Outerwear lab',
    title: 'Weather-ready shells without the noise',
    description:
      'Taped seams, breathable membranes, and city-quiet silhouettes. Built for commutes that do not wait on the forecast.',
    primaryTo: '/collections/outerwear',
    primaryLabel: 'Shop outerwear',
    secondaryTo: '/products/nord-shell-jacket',
    secondaryLabel: 'Nord Shell',
  },
  {
    id: 'hero-3',
    image: '/images/col-knitwear.jpg',
    imageLabel: 'Folded knit scarves and soft wool layers',
    eyebrow: 'Knit atelier',
    title: 'Merino that earns its place in the rotation',
    description:
      'Fibers that regulate temperature and resist odor—fewer washes, longer wear. Rib that keeps its grip after travel.',
    primaryTo: '/collections/knitwear',
    primaryLabel: 'Explore knitwear',
    secondaryTo: '/products/fjell-merino-crew',
    secondaryLabel: 'Fjell Merino Crew',
  },
  {
    id: 'hero-4',
    image: '/images/col-new-arrivals.jpg',
    imageLabel: 'Urban street style — layered neutral outfit',
    eyebrow: 'Just landed',
    title: 'New arrivals in small batches',
    description:
      'First runs on shells, linen shirting, and cold-weather knits. When a color sells through, we restock thoughtfully—not overnight.',
    primaryTo: '/collections/new-arrivals',
    primaryLabel: 'See new arrivals',
    secondaryTo: '/shop',
    secondaryLabel: 'Shop all',
  },
]

export function HomePage() {
  const bestsellers = products.filter((p) => p.collectionHandles.includes('bestsellers'))
  const highlights = products.filter((p) => ['p2', 'p3', 'p8'].includes(p.id))

  return (
    <div>
      <HeroSlider slides={heroSlides} />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-3xl text-secondary sm:text-4xl">Featured collections</h2>
            <p className="mt-2 max-w-xl text-secondary-muted">
              Curated lanes—shop like Search & Discovery, without the clutter.
            </p>
          </div>
          <Link to="/collections" className="text-sm font-medium text-accent hover:underline">
            See all collections →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.slice(0, 3).map((c) => (
            <Link
              key={c.id}
              to={`/collections/${c.handle}`}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="aspect-[4/3]">
                <img
                  src={c.image}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-primary">
                <p className="font-heading text-2xl">{c.title}</p>
                <p className="mt-1 text-sm text-primary/80 line-clamp-2">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="font-heading text-3xl text-secondary sm:text-4xl">Best-selling right now</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-heading text-center text-3xl text-secondary sm:text-4xl">
          Why customers reset their wardrobes here
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {/**/}
          {[
            {
              t: 'Designed for density',
              d: 'Urban commutes, impromptu weekends—pieces layer without bulk.',
            },
            {
              t: 'Supply you can trace',
              d: 'Mills and tanneries disclosed at the product level, always.',
            },
            {
              t: 'Quietly technical',
              d: 'Weather protection and thermoregulation—never loud branding.',
            },
          ].map((x) => (
            <div key={x.t} className="rounded-xl border border-secondary/10 bg-white/80 p-6 text-center">
              <p className="font-heading text-xl text-secondary">{x.t}</p>
              <p className="mt-3 text-sm text-secondary-muted">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-secondary/10 bg-primary-dark/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-heading text-3xl text-secondary sm:text-4xl">Product highlights</h2>
              <p className="mt-4 text-secondary-muted">
                Editor&apos;s picks with AI-refined storytelling—benefit-led copy, honest materials,
                and shipping notes you actually need before you click add to cart.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-secondary">
                {highlights.map((p) => (
                  <li key={p.id}>
                    <Link to={`/products/${p.handle}`} className="hover:text-accent">
                      <span className="font-medium">{p.title}</span>
                      <span className="text-secondary-muted"> — {p.shippingSnippet}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {highlights.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="font-heading text-center text-3xl text-secondary">In their words</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              q: 'Finally a shell that does not scream “trail.” I wear mine to client days.',
              a: 'Leah, Portland',
            },
            {
              q: 'Merino crew survived a three-week trip with two washes. Still holds shape.',
              a: 'Jon, Copenhagen',
            },
            {
              q: 'Returns were painless—label in the box, refund in four days.',
              a: 'Amira, Toronto',
            },
          ].map((t) => (
            <blockquote
              key={t.a}
              className="rounded-xl border border-secondary/10 bg-white/70 p-6 text-sm text-secondary-muted"
            >
              <p className="text-secondary">“{t.q}”</p>
              <footer className="mt-4 text-xs font-medium uppercase tracking-wide text-accent">
                {t.a}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-secondary text-primary">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="sr-only">Trust</h2>
          <TrustBadges inverse />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="rounded-2xl border border-secondary/10 bg-white/80 px-6 py-12 text-center sm:px-12">
          <h2 className="font-heading text-3xl text-secondary">Notes from the studio</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-secondary-muted">
            Occasional letters—restocks, fabric deep-dives, no daily noise.
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault()
              const fd = new FormData(e.currentTarget)
              const em = String(fd.get('email') ?? '')
              try {
                if (em) localStorage.setItem('verden_newsletter', em)
              } catch {
                /* ignore */
              }
              e.currentTarget.reset()
              alert('Thanks — you are on the list.')
            }}
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <label htmlFor="home-news-email" className="sr-only">
              Email
            </label>
            <input
              id="home-news-email"
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="flex-1 rounded-lg border border-secondary/15 bg-white px-4 py-3 text-sm focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
            >
              Join
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
