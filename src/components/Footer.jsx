import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 rounded-[2px] bg-primary" aria-hidden="true" />
            <span className="font-heading text-sm font-bold tracking-[0.06em] text-ink">
              PLAYVAULT®
            </span>
          </div>
          <p className="text-xs text-muted">
            PLAYVAULT® — Tugas P9 Teknologi Web (Muhammad Nabil Izazi · 2500016067 · Kelas B)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <nav aria-label="Navigasi footer" className="flex items-center gap-5 font-heading text-xs font-semibold tracking-wider text-muted">
            <Link to="/" className="transition-colors hover:text-ink">
              BERANDA
            </Link>
            <Link to="/games" className="transition-colors hover:text-ink">
              KATALOG
            </Link>
            <Link to="/about" className="transition-colors hover:text-ink">
              TENTANG
            </Link>
          </nav>

          <a
            href="https://www.cheapshark.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] font-medium text-muted transition-colors hover:text-primary"
          >
            DATA: CHEAPSHARK API
          </a>
        </div>
      </div>
    </footer>
  )
}
