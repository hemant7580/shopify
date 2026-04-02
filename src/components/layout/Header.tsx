import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

const nav = [
  { to: '/collections', label: 'Collections' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function linkClass({ isActive }: { isActive: boolean }) {
  return [
    'text-sm font-medium tracking-wide transition',
    isActive ? 'text-accent' : 'text-secondary hover:text-accent',
  ].join(' ')
}

export function Header() {
  const { cart } = useStore()
  const count = cart.reduce((n, l) => n + l.quantity, 0)

  return (
    <header className="sticky top-0 z-50 border-b border-secondary/10 bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-primary">
            <span className="font-heading text-lg">V</span>
          </div>
          <span className="font-heading text-xl tracking-tight sm:text-2xl">VERDEN</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/track-order"
            className="hidden text-sm text-secondary-muted hover:text-accent sm:block"
          >
            Track order
          </Link>
          <Link
            to="/cart"
            className="relative rounded-full border border-secondary/15 bg-white px-4 py-2 text-sm font-medium text-secondary hover:border-accent"
          >
            Cart
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] text-white">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

      <nav
        className="flex gap-4 overflow-x-auto border-t border-secondary/5 px-4 py-2 md:hidden"
        aria-label="Mobile"
      >
        <NavLink to="/" end className="whitespace-nowrap text-xs font-medium text-secondary">
          Home
        </NavLink>
        {nav.map((item) => (
          <NavLink key={item.to} to={item.to} className="whitespace-nowrap text-xs font-medium text-secondary">
            {item.label}
          </NavLink>
        ))}
        <Link to="/faq" className="whitespace-nowrap text-xs font-medium text-secondary">
          FAQ
        </Link>
      </nav>
    </header>
  )
}
