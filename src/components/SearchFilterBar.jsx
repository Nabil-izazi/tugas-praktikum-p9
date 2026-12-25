import { ArrowUpDown, Search } from 'lucide-react'

export const FILTERS = [
  { value: 'all', label: 'Semua' },
  { value: 'discount', label: 'Diskon ≥ 50%' },
  { value: 'rating', label: 'Rating ≥ 80' },
]

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Terpopuler' },
  { value: 'discount-desc', label: 'Diskon Tertinggi' },
  { value: 'price-asc', label: 'Harga Termurah' },
  { value: 'rating-desc', label: 'Rating Tertinggi' },
]

export default function SearchFilterBar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  sort = 'popular',
  onSortChange,
  resultCount,
  totalCount,
}) {
  return (
    <div className="flex flex-col gap-4 rounded border border-line bg-surface p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-md">
          <label htmlFor="catalog-search" className="sr-only">
            Cari judul game
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari judul game..."
            className="w-full rounded-[2px] border border-line-strong bg-bg py-2 pl-9 pr-9 text-sm text-ink placeholder:text-muted transition focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          {search.length > 0 && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              title="Hapus pencarian"
              className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-base leading-none text-muted transition hover:bg-surface-elevated hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              ×
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.value
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onFilterChange(item.value)}
                aria-pressed={active}
                className={`rounded-[2px] border px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? 'border-primary bg-primary text-paper'
                    : 'border-line bg-bg text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted" aria-live="polite">
          Menampilkan <span className="font-mono font-semibold tabular-nums text-ink">{resultCount}</span>
          {typeof totalCount === 'number' && (
            <>
              {' '}dari <span className="font-mono font-semibold tabular-nums text-ink">{totalCount}</span>
            </>
          )}{' '}
          game
        </p>

        {onSortChange && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort"
              className="inline-flex items-center gap-1.5 text-sm text-muted"
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              Urutkan
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
              className="rounded-[2px] border border-line-strong bg-bg px-3 py-1.5 font-mono text-xs text-ink transition hover:border-primary/60 focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value} className="bg-surface text-ink">
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  )
}
