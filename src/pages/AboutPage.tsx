import { Link } from 'react-router-dom'
import { BRAND } from '../data/brand'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h1 className="font-heading text-4xl text-secondary sm:text-5xl">
            Calm clothes for real life
          </h1>
          <p className="mt-6 text-secondary-muted">
            {BRAND.name} began as a small outerwear project between two product designers tired of
            loud logos and disposable fabrications. Today we partner with mills across Portugal,
            Italy, and Japan to build layers you will still reach for a decade from now.
          </p>
          <p className="mt-4 text-secondary-muted">
            We publish factory relationships at the product level, cap production runs, and design
            packaging to disappear—recyclable mailers, no excess inserts.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 text-sm font-medium uppercase tracking-wider text-white hover:bg-accent-hover"
          >
            Shop the collection
          </Link>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src="/images/about-studio.jpg"
            alt="Studio fabric samples"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
