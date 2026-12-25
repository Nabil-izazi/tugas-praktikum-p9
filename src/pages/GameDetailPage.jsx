import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  ExternalLink,
  Gamepad2,
  RefreshCw,
  Star,
  ThumbsUp,
  TrendingDown,
} from 'lucide-react'
import LoadingState from '../components/LoadingState'
import { fetchGameById, getStoreName } from '../services/gameApi'

function formatUSD(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '-'
  return `$${num.toFixed(2)}`
}

function formatPrice(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '-'
  return num === 0 ? 'Gratis' : formatUSD(num)
}

function formatDate(value) {
  if (!value) return '-'
  const d =
    typeof value === 'number' || /^\d+$/.test(String(value))
      ? new Date(Number(value) * (Number(value) < 1e12 ? 1000 : 1))
      : new Date(value)
  if (Number.isNaN(d.getTime()) || d.getTime() <= 0) return '-'
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function GameDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadTick, setReloadTick] = useState(0)
  const [imgIndex, setImgIndex] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setGame(null)
    setImgIndex(0)

    async function load() {
      try {
        const data = await fetchGameById(id)
        if (!cancelled) setGame(data)
      } catch (err) {
        if (!cancelled) setError(err?.message || 'Gagal memuat detail game')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [id, reloadTick])

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1)
    else navigate('/games')
  }

  const backButton = (
    <button
      type="button"
      onClick={handleBack}
      className="mb-6 inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      Kembali
    </button>
  )

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <LoadingState variant="detail" />
      </div>
    )
  }

  if (error || !game) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        {backButton}
        <div
          role="alert"
          className="flex flex-col items-center gap-4 rounded border border-danger/40 bg-danger/10 p-10 text-center"
        >
          <AlertCircle className="h-10 w-10 text-danger" aria-hidden="true" />
          <h1 className="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {error ? 'Gagal Memuat Detail Game' : 'Game Tidak Ditemukan'}
          </h1>
          <p className="max-w-lg text-sm text-muted sm:text-base">
            {error
              ? `Terjadi kesalahan saat mengambil data: ${error}`
              : `Game dengan ID "${id}" tidak tersedia atau sudah tidak memiliki penawaran aktif.`}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {error && (
              <button
                type="button"
                onClick={() => setReloadTick((prev) => prev + 1)}
                className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Coba Lagi
              </button>
            )}
            <Link
              to="/games"
              className="inline-flex items-center gap-2 rounded-[2px] bg-primary px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const coverSources = [game.cover, game.thumb].filter(
    (url, index, arr) => Boolean(url) && arr.indexOf(url) === index,
  )
  const currentCoverSrc = coverSources[imgIndex] || null

  const deals = Array.isArray(game.deals) ? [...game.deals] : []
  deals.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0))
  const cheapestDeal = deals[0] || null
  const lowestPrice = cheapestDeal ? Number(cheapestDeal.price) : null

  const displaySalePrice = cheapestDeal ? Number(cheapestDeal.price) : Number(game.salePrice)
  const displayNormalPrice =
    cheapestDeal && Number(cheapestDeal.retailPrice) > 0
      ? Number(cheapestDeal.retailPrice)
      : Number(game.normalPrice)
  const savings = Math.round(
    Number(cheapestDeal?.savings ?? game.savings) ||
      (displayNormalPrice > 0 ? (1 - displaySalePrice / displayNormalPrice) * 100 : 0),
  )

  return (
    <div className="relative overflow-hidden">
      {/* Subtle Blurred Ambient Backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] overflow-hidden"
        aria-hidden="true"
      >
        {currentCoverSrc && (
          <img
            src={currentCoverSrc}
            alt=""
            className="h-full w-full scale-105 object-cover opacity-15 blur-2xl"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-bg/45 via-bg/85 to-bg" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        {backButton}

        {/* 2-Column Hero Detail */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded border border-line-strong bg-surface-elevated lg:col-span-7">
            <div className="aspect-video w-full overflow-hidden">
              {currentCoverSrc ? (
                <img
                  src={currentCoverSrc}
                  alt={game.title}
                  onError={() => setImgIndex((prev) => prev + 1)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-elevated via-surface to-bg px-6 text-center">
                  <Gamepad2 className="h-12 w-12 text-muted/70" aria-hidden="true" />
                  <span className="font-heading text-sm font-medium text-muted">{game.title}</span>
                </div>
              )}
            </div>
          </div>

          {/* Signature Tactile Paper Purchase Ticket */}
          <div className="rounded bg-paper p-6 text-paper-ink shadow-xl lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
              01 // DETAIL PENAWARAN
            </p>
            <h1 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight text-paper-ink sm:text-3xl">
              {game.title}
            </h1>

            <div className="mt-5 flex items-stretch overflow-hidden rounded-[3px] border border-paper-line bg-white/40 font-mono tabular-nums">
              {savings > 0 && (
                <div className="flex flex-col justify-center bg-primary px-4 py-2.5 text-paper">
                  <span className="text-[10px] font-bold tracking-wider">DISKON</span>
                  <span className="text-xl font-bold leading-tight">-{savings}%</span>
                </div>
              )}
              <div className="flex flex-col justify-center px-4 py-2.5">
                {savings > 0 && displayNormalPrice > 0 && (
                  <span className="text-xs font-semibold uppercase text-paper-muted line-through">
                    HARGA NORMAL {formatUSD(displayNormalPrice)}
                  </span>
                )}
                <span className="text-3xl font-bold leading-tight text-paper-ink">
                  {formatPrice(displaySalePrice)}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {cheapestDeal && cheapestDeal.dealID && (
                <a
                  href={`https://www.cheapshark.com/redirect?dealID=${cheapestDeal.dealID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-paper-ink px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider text-paper transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Beli Termurah di {getStoreName(cheapestDeal.storeID)}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {game.steamAppID && (
                <a
                  href={`https://store.steampowered.com/app/${game.steamAppID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-paper-line bg-transparent px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-paper-ink transition hover:border-paper-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Lihat Halaman di Steam
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Compact Spec Strip on Paper */}
            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-paper-line pt-5 text-xs">
              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-paper-muted">
                  <Star className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Metacritic
                </dt>
                <dd className="mt-1 font-mono text-sm font-bold tabular-nums text-paper-ink">
                  {Number(game.metacriticScore) > 0 ? game.metacriticScore : '-'}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-paper-muted">
                  <ThumbsUp className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Rating Steam
                </dt>
                <dd className="mt-1 text-sm font-semibold text-paper-ink">
                  {Number(game.steamRatingPercent) > 0 ? (
                    <>
                      <span className="font-mono font-bold tabular-nums">
                        {game.steamRatingPercent}%
                      </span>
                      {game.steamRatingText && (
                        <span className="ml-1 text-xs font-normal text-paper-muted">
                          {game.steamRatingText}
                        </span>
                      )}
                    </>
                  ) : (
                    '-'
                  )}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-paper-muted">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Tanggal Rilis
                </dt>
                <dd className="mt-1 text-sm font-medium text-paper-ink">
                  {formatDate(game.releaseDate)}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-paper-muted">
                  <TrendingDown className="h-3.5 w-3.5 text-discount" aria-hidden="true" />
                  Termurah Rekor
                </dt>
                <dd className="mt-1 text-sm text-paper-ink">
                  {game.cheapestPriceEver ? (
                    <>
                      <span className="font-mono font-bold tabular-nums text-discount">
                        {formatPrice(game.cheapestPriceEver.price)}
                      </span>
                      <span className="ml-1 text-xs text-paper-muted">
                        ({formatDate(game.cheapestPriceEver.date)})
                      </span>
                    </>
                  ) : (
                    '-'
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Deals Comparison Table */}
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                02 // MATRIKS HARGA TOKO
              </p>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-ink">
                Perbandingan Harga Resmi
              </h2>
            </div>
            <span className="font-mono text-xs tabular-nums text-muted">
              {deals.length} penawaran
            </span>
          </div>

          {deals.length === 0 ? (
            <p className="rounded border border-line bg-surface p-6 text-sm text-muted">
              Belum ada penawaran toko untuk game ini.
            </p>
          ) : (
            <div className="overflow-x-auto rounded border border-line bg-surface">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line bg-surface-elevated font-mono text-[11px] uppercase tracking-wider text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">
                      Toko Resmi
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">
                      Harga Promo
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">
                      Harga Normal
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">
                      Hemat
                    </th>
                    <th scope="col" className="px-4 py-3 text-right font-bold">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {deals.map((deal) => {
                    const dealSavings = Math.round(Number(deal.savings) || 0)
                    const dealPrice = Number(deal.price)
                    const isLowest = lowestPrice !== null && dealPrice === lowestPrice
                    return (
                      <tr
                        key={deal.dealID || `${deal.storeID}-${deal.price}`}
                        className={`border-b border-line last:border-0 ${
                          isLowest ? 'bg-surface-elevated/70' : ''
                        }`}
                      >
                        <td className="px-4 py-3.5 text-ink">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{getStoreName(deal.storeID)}</span>
                            {isLowest && (
                              <span className="rounded-[2px] bg-discount px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">
                                Termurah
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-bold tabular-nums text-discount-text">
                          {dealPrice === 0 ? 'Gratis' : formatUSD(dealPrice)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-muted line-through">
                          {formatUSD(deal.retailPrice)}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-ink">
                          {dealSavings > 0 ? `-${dealSavings}%` : '-'}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <a
                            href={`https://www.cheapshark.com/redirect?dealID=${deal.dealID}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            Beli <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
