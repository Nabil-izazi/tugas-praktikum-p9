import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, RefreshCw, SearchX } from 'lucide-react'
import GameCard from '../components/GameCard'
import SearchFilterBar, { FILTERS, SORT_OPTIONS } from '../components/SearchFilterBar'
import LoadingState from '../components/LoadingState'
import { fetchGames } from '../services/gameApi'

const MAX_GAMES = 12
const VALID_FILTERS = FILTERS.map((f) => f.value)
const VALID_SORTS = SORT_OPTIONS.map((s) => s.value)

function getBestRating(game) {
  return Math.max(Number(game.metacriticScore) || 0, Number(game.steamRatingPercent) || 0)
}

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  const rawFilter = searchParams.get('filter')
  const filter = VALID_FILTERS.includes(rawFilter) ? rawFilter : 'all'

  const rawSort = searchParams.get('sort')
  const sort = VALID_SORTS.includes(rawSort) ? rawSort : 'popular'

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
        if (!cancelled) setError(err?.message || 'Gagal memuat data katalog')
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
    } catch (err) {
      setError(err?.message || 'Gagal memuat data katalog')
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (nextFilter) => {
    const nextParams = new URLSearchParams(searchParams)
    if (!nextFilter || nextFilter === 'all') {
      nextParams.delete('filter')
    } else {
      nextParams.set('filter', nextFilter)
    }
    setSearchParams(nextParams, { replace: true })
  }

  const handleSortChange = (nextSort) => {
    const nextParams = new URLSearchParams(searchParams)
    if (!nextSort || nextSort === 'popular') {
      nextParams.delete('sort')
    } else {
      nextParams.set('sort', nextSort)
    }
    setSearchParams(nextParams, { replace: true })
  }

  const handleReset = () => {
    setSearch('')
    setSearchParams({}, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = games
      .filter((g) => (q ? String(g.title).toLowerCase().includes(q) : true))
      .filter((g) => {
        if (filter === 'discount') return Number(g.savings) >= 50
        if (filter === 'rating') {
          return Number(g.metacriticScore) >= 80 || Number(g.steamRatingPercent) >= 80
        }
        return true
      })

    const sorted = [...list]
    if (sort === 'discount-desc') {
      sorted.sort((a, b) => (Number(b.savings) || 0) - (Number(a.savings) || 0))
    } else if (sort === 'price-asc') {
      sorted.sort((a, b) => (Number(a.salePrice) || 0) - (Number(b.salePrice) || 0))
    } else if (sort === 'rating-desc') {
      sorted.sort((a, b) => getBestRating(b) - getBestRating(a))
    }

    return sorted.slice(0, MAX_GAMES)
  }, [games, search, filter, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <header className="mb-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
          01 // KATALOG GAME
        </p>
        <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight text-ink">
          Katalog Game
        </h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Cari, saring, dan urutkan penawaran game PC terbaik dari berbagai toko digital.
        </p>
      </header>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={handleFilterChange}
        sort={sort}
        onSortChange={handleSortChange}
        resultCount={loading ? 0 : filtered.length}
        totalCount={loading ? undefined : Math.min(games.length, MAX_GAMES)}
      />

      <section className="mt-8" aria-label="Daftar game">
        <h2 className="sr-only">Daftar Hasil Katalog</h2>
        {loading ? (
          <LoadingState count={8} />
        ) : error ? (
          <div
            role="alert"
            className="flex flex-col items-start justify-between gap-4 rounded border border-danger/40 bg-danger/10 p-6 text-ink sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
              <div>
                <p className="font-heading font-semibold text-ink">Gagal memuat katalog game</p>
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
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded border border-line bg-surface p-10 text-center">
            <SearchX className="h-10 w-10 text-muted" aria-hidden="true" />
            <p className="font-heading text-lg font-semibold text-ink">Tidak ada game yang cocok</p>
            <p className="text-sm text-muted">
              Coba ubah kata kunci pencarian, filter, atau urutan yang dipilih.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-2 rounded-[2px] border border-line-strong bg-bg px-4 py-2 text-sm font-semibold text-ink transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
