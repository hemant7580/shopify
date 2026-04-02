import { Link } from 'react-router-dom'

const policies = [
  { to: '/policies/shipping', label: 'Shipping' },
  { to: '/policies/returns', label: 'Returns' },
  { to: '/policies/privacy', label: 'Privacy' },
  { to: '/policies/terms', label: 'Terms' },
]

export function Footer() {
  return (
    <footer className="mt-auto border-t border-secondary/10 bg-secondary text-primary">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-secondary">
                <span className="font-heading text-xl">V</span>
              </div>
              <span className="font-heading text-2xl">VERDEN</span>
            </div>
            <p className="mt-4 max-w-md text-sm text-primary/80">
              Nordic-inspired layers for cities and trailheads alike. We design for longevity, fair
              production, and calm confidence—never loud trends.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/60">Explore</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/shop" className="hover:text-accent">
                  Shop all
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-accent">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent">
                  About us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-accent">
                  Track order
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary/60">Policies</p>
            <ul className="mt-4 space-y-2 text-sm">
              {policies.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="hover:text-accent">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-primary/60">Social</p>
            <div className="mt-3 flex gap-4 text-sm">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>
        <p className="mt-12 border-t border-primary/10 pt-8 text-center text-xs text-primary/50">
          © {new Date().getFullYear()} VERDEN Studio. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
