import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, ArrowRight, Gamepad2, RefreshCw, Star } from 'lucide-react'
import GameCard from '../components/GameCard'
import LoadingState from '../components/LoadingState'
import { fetchGames } from '../services/gameApi'

function formatUSD(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '-'
  return `$${num.toFixed(2)}`
}

function SpotlightThumb({ game }) {
  const sources = [game?.cover, game?.thumb].filter(
    (url, idx, arr) => Boolean(url) && arr.indexOf(url) === idx,
  )
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    setIdx(0)
  }, [game?.id, game?.cover, game?.thumb])

  const src = sources[idx] || null
  return src ? (
    <img
      src={src}
      alt=""
      onError={() => setIdx((prev) => prev + 1)}
      className="h-full w-full object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-surface-elevated">
      <Gamepad2 className="h-4 w-4 text-muted" aria-hidden="true" />
    </div>
  )
}

export default function HomePage() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [heroImgIndex, setHeroImgIndex] = useState(0)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const data = await fetchGames()
        if (!cancelled) {
          setGames(Array.isArray(data) ? data : [])
          setError(null)
        }
      } catch (err) {
        if (!cancelled) setError(err?.message || 'Gagal memuat data game')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const handleRetry = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchGames()
      setGames(Array.isArray(data) ? data : [])
      setActiveIndex(0)
    } catch (err) {
      setError(err?.message || 'Gagal memuat data game')
    } finally {
      setLoading(false)
    }
  }

  const spotlightGames = games.slice(0, 5)
  const activeGame = spotlightGames[activeIndex] || games[0] || null

  const heroSources = [activeGame?.cover, activeGame?.thumb].filter(
    (url, index, arr) => Boolean(url) && arr.indexOf(url) === index,
  )
  const heroSrc = heroSources[heroImgIndex] || null

  useEffect(() => {
    setHeroImgIndex(0)
  }, [activeGame?.id, activeGame?.cover, activeGame?.thumb])

  const activeSavings = Math.round(Number(activeGame?.savings) || 0)
  const activeSaleNum = Number(activeGame?.salePrice)
  const activeIsFree = !Number.isNaN(activeSaleNum) && activeSaleNum === 0
  const activeHasMetacritic = Number(activeGame?.metacriticScore) > 0
  const activeHasSteam = Number(activeGame?.steamRatingPercent) > 0

  const bigDiscountCount = games.filter((g) => Number(g.savings) >= 50).length
  const highRatingCount = games.filter(
    (g) => Number(g.metacriticScore) >= 80 || Number(g.steamRatingPercent) >= 80,
  ).length
  const lowestSalePrice = games.length
    ? Math.min(...games.map((g) => Number(g.salePrice) || 0))
    : null

  const utilityLinks = [
    {
      to: '/games?filter=discount',
      label: 'DISKON ≥ 50%',
      count: loading ? '...' : `${bigDiscountCount}`,
      accent: 'text-ink',
    },
    {
      to: '/games?filter=rating',
      label: 'RATING ≥ 80',
      count: loading ? '...' : `${highRatingCount}`,
      accent: 'text-ink',
    },
    {
      to: '/games?sort=price-asc',
      label: 'TERMURAH',
      count:
        loading || lowestSalePrice === null
          ? '...'
          : lowestSalePrice === 0
            ? 'Gratis'
            : formatUSD(lowestSalePrice),
      accent: 'text-discount-text',
    },
    {
      to: '/games',
      label: 'SEMUA KATALOG',
      count: loading ? '...' : `${games.length || 12}`,
      accent: 'text-primary',
    },
  ]

  const widePromoGames = games.length >= 3 ? games.slice(1, 3) : games.slice(0, 2)
  const gridPromoGames = games.length >= 7 ? games.slice(3, 7) : games.slice(2, 6)

  return (
    <div className="bg-industrial-grid">
      {/* Interactive Editorial Spotlight Stage */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6">
        {loading ? (
          <div
            className="grid grid-cols-1 gap-4 lg:grid-cols-12"
            role="status"
            aria-label="Memuat sorotan utama"
          >
            <div className="aspect-video animate-pulse rounded border border-line bg-surface lg:col-span-8" />
            <div className="flex flex-col gap-2 lg:col-span-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[74px] animate-pulse rounded border border-line bg-surface"
                />
              ))}
            </div>
            <span className="sr-only">Memuat...</span>
          </div>
        ) : activeGame ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left: Crisp 16:9 Showcase + Tactile Paper Price Ticket */}
            <div className="relative overflow-hidden rounded border border-line-strong bg-surface lg:col-span-8">
              <div className="relative aspect-[16/10] w-full sm:aspect-video">
                {heroSrc ? (
                  <img
                    src={heroSrc}
                    alt={activeGame.title}
                    onError={() => setHeroImgIndex((prev) => prev + 1)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-surface-elevated">
                    <Gamepad2 className="h-14 w-14 text-muted/60" aria-hidden="true" />
                  </div>
                )}

                <div
                  className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-bg/92 via-bg/40 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="font-bold text-primary">01 // SOROTAN UTAMA</span>
                    {(activeHasMetacritic || activeHasSteam) && (
                      <>
                        <span className="text-line-strong" aria-hidden="true">
                          /
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-rating">
                          <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          {activeHasMetacritic
                            ? `METACRITIC ${activeGame.metacriticScore}`
                            : `STEAM ${activeGame.steamRatingPercent}%`}
                        </span>
                      </>
                    )}
                  </div>

                  <h1 className="mt-2 max-w-2xl font-heading text-2xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                    {activeGame.title}
                  </h1>

                  {/* Signature Tactile Paper Price Ticket */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <div className="inline-flex flex-wrap items-stretch overflow-hidden rounded-[3px] bg-paper text-paper-ink shadow-lg">
                      {activeSavings > 0 && (
                        <div className="flex flex-col justify-center bg-primary px-3.5 py-2 text-paper">
                          <span className="font-mono text-[10px] font-bold tracking-wider">
                            HEMAT
                          </span>
                          <span className="font-mono text-lg font-bold leading-tight tabular-nums">
                            -{activeSavings}%
                          </span>
                        </div>
                      )}

                      <div className="flex flex-col justify-center px-4 py-2 font-mono tabular-nums">
                        {activeSavings > 0 && Number(activeGame.normalPrice) > 0 && (
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-paper-muted line-through">
                            NORMAL {formatUSD(activeGame.normalPrice)}
                          </span>
                        )}
                        <span className="text-xl font-bold leading-tight text-paper-ink sm:text-2xl">
                          {activeIsFree ? 'Gratis' : formatUSD(activeGame.salePrice)}
                        </span>
                      </div>

                      <div className="flex items-center pr-2.5 py-2 pl-1">
                        <Link
                          to={`/games/${activeGame.id}`}
                          className="inline-flex items-center gap-2 rounded-[2px] bg-paper-ink px-4 py-2.5 font-heading text-xs font-bold tracking-wider text-paper transition hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          LIHAT DEAL <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <Link
                      to="/games"
                      className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-bg/80 px-4 py-3 font-heading text-xs font-bold tracking-wider text-ink backdrop-blur-sm transition hover:border-primary/60 hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      SEMUA KATALOG
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: 01 // ANTREAN SOROTAN Ledger */}
            <div
              className="flex flex-col overflow-hidden rounded border border-line bg-surface lg:col-span-4"
              role="region"
              aria-label="Pilih game sorotan"
            >
              <div className="border-b border-line px-4 py-3">
                <p className="font-mono text-[11px] font-bold tracking-wider text-primary">
                  01 // ANTREAN SOROTAN
                </p>
              </div>
              <div className="flex flex-1 flex-col divide-y divide-line">
                {spotlightGames.map((item, idx) => {
                  const isSelected = idx === activeIndex
                  const itemSavings = Math.round(Number(item.savings) || 0)
                  const itemSale = Number(item.salePrice)
                  const itemFree = !Number.isNaN(itemSale) && itemSale === 0

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`flex flex-1 items-center gap-3 px-4 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isSelected
                          ? 'border-l-4 border-l-primary bg-surface-elevated'
                          : 'border-l-4 border-l-transparent hover:bg-surface-elevated/60'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isSelected ? 'text-primary' : 'text-muted'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="aspect-video w-16 shrink-0 overflow-hidden rounded-[2px] border border-line bg-bg">
                        <SpotlightThumb game={item} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`line-clamp-1 font-heading text-sm font-semibold ${
                            isSelected ? 'text-ink' : 'text-ink/85'
                          }`}
                        >
                          {item.title}
                        </p>
                        <div className="mt-1 flex items-center gap-2 font-mono text-xs tabular-nums">
                          {itemSavings > 0 && (
                            <span
                              className={`rounded-[2px] px-1.5 py-0.5 text-[10px] font-bold ${
                                isSelected
                                  ? 'bg-discount text-paper'
                                  : 'bg-bg text-discount-text'
                              }`}
                            >
                              -{itemSavings}%
                            </span>
                          )}
                          <span className="font-semibold text-ink">
                            {itemFree ? 'Gratis' : formatUSD(item.salePrice)}
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-ink">
              Etalase Penawaran Game PC
            </h1>
            {error && (
              <div
                role="alert"
                className="mt-5 flex flex-col items-start justify-between gap-4 rounded border border-danger/40 bg-danger/10 p-5 text-ink sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
                  <div>
                    <p className="font-heading font-semibold text-ink">Gagal memuat sorotan utama</p>
                    <p className="text-sm text-muted">{error}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex shrink-0 items-center gap-2 rounded-[2px] bg-primary px-4 py-2 text-sm font-semibold text-paper transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Coba Lagi
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Single-Line Industrial Utility Bar */}
      <nav
        aria-label="Filter cepat penawaran"
        className="border-y border-line bg-surface"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
            PINTASAN //
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
            {utilityLinks.map(({ to, label, count, accent }) => (
              <Link
                key={to}
                to={to}
                className="group inline-flex items-center gap-2 font-semibold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className={`${accent} group-hover:text-primary`}>{label}</span>
                <span className="rounded-[2px] border border-line bg-bg px-1.5 py-0.5 tabular-nums text-muted group-hover:text-ink">
                  {count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Section 02: Kurasi Minggu Ini */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
              02 // KURASI MINGGU INI
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-ink">
              Pilihan &amp; Promo Terbaik
            </h2>
          </div>
          <Link
            to="/games"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            LIHAT SEMUA ({games.length || 12})
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {loading ? (
          <LoadingState count={6} />
        ) : error ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded border border-danger/40 bg-danger/10 p-6 text-ink sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
              <div>
                <p className="font-heading font-semibold text-ink">Gagal memuat daftar game</p>
                <p className="text-sm text-muted">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex shrink-0 items-center gap-2 rounded-[2px] bg-primary px-4 py-2 text-sm font-semibold text-paper transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Coba Lagi
            </button>
          </div>
        ) : games.length === 0 ? (
          <p className="rounded border border-line bg-surface p-6 text-sm text-muted">
            Belum ada data game tersedia saat ini.
          </p>
        ) : (
          <div className="space-y-4">
            {widePromoGames.length > 0 && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {widePromoGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            )}
            {gridPromoGames.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {gridPromoGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
