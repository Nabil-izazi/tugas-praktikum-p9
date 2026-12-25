import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export default function NotFoundPage() {
  const navigate = useNavigate()

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate('/')
  }

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <div className="w-full max-w-lg rounded border border-line-strong bg-surface p-8 sm:p-10">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-muted">
          ERR // 404
        </p>
        <p className="mt-2 font-mono text-6xl font-bold tracking-tight tabular-nums text-primary sm:text-7xl">
          404
        </p>
        <h1 className="mt-3 font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Halaman atau penawaran game yang kamu cari tidak tersedia, sudah kedaluwarsa, atau alamat
          URL yang dimasukkan keliru.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-bg px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali
          </button>
          <Link
            to="/games"
            className="inline-flex items-center gap-2 rounded-[2px] bg-primary px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-paper transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Jelajahi Katalog
          </Link>
        </div>
      </div>
    </div>
  )
}
