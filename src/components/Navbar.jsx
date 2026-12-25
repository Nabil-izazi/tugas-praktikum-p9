import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'

const links = [
  { to: '/', label: 'BERANDA', end: true },
  { to: '/games', label: 'KATALOG' },
  { to: '/about', label: 'TENTANG' },
]

const desktopLinkClass = ({ isActive }) =>
  `inline-flex h-16 items-center border-b-2 px-1 font-heading text-xs font-bold tracking-[0.12em] transition-colors ${
    isActive
      ? 'border-primary text-ink'
      : 'border-transparent text-muted hover:text-ink'
  }`

const mobileLinkClass = ({ isActive }) =>
  `block border-l-2 px-3 py-2.5 font-heading text-xs font-bold tracking-[0.12em] transition-colors ${
    isActive
      ? 'border-primary bg-surface-elevated text-ink'
      : 'border-transparent text-muted hover:bg-surface hover:text-ink'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggleButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
        aria-label="Navigasi utama"
      >
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-[0.06em] text-ink"
            onClick={() => setOpen(false)}
          >
            <span className="h-4 w-4 rounded-[2px] bg-primary" aria-hidden="true" />
            <span>PLAYVAULT®</span>
          </Link>
          <span className="hidden font-mono text-[11px] font-medium tracking-wider text-muted lg:inline">
            VOL.09 // PC DEALS
          </span>
        </div>

        <ul className="hidden h-full items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.to} className="h-full">
              <NavLink to={l.to} end={l.end} className={desktopLinkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-3 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-primary/60 hover:bg-surface-elevated hover:text-ink"
            onClick={() => setOpen(false)}
          >
            <Search className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">CARI GAME</span>
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-strong bg-surface text-ink transition-colors hover:border-primary/60 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="flex flex-col gap-1 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-md md:hidden"
        >
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={mobileLinkClass}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
