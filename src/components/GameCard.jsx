import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Gamepad2, Star } from 'lucide-react'

function formatUSD(value) {
  const num = Number(value)
  if (Number.isNaN(num)) return '-'
  return `$${num.toFixed(2)}`
}

export default function GameCard({ game }) {
  const sources = [game?.cover, game?.thumb].filter(
    (url, index, arr) => Boolean(url) && arr.indexOf(url) === index,
  )
  const [sourceIndex, setSourceIndex] = useState(0)

  useEffect(() => {
    setSourceIndex(0)
  }, [game?.id, game?.cover, game?.thumb])

  if (!game) return null

  const currentSrc = sources[sourceIndex] || null
  const savings = Math.round(Number(game.savings) || 0)
  const salePriceNum = Number(game.salePrice)
  const isFree = !Number.isNaN(salePriceNum) && salePriceNum === 0
  const hasMetacritic = Number(game.metacriticScore) > 0
  const hasSteam = Number(game.steamRatingPercent) > 0

  return (
    <Link
      to={`/games/${game.id}`}
      className="group flex flex-col overflow-hidden rounded border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-video overflow-hidden bg-surface-elevated">
        {currentSrc ? (
          <img
            src={currentSrc}
            alt={game.title}
            loading="lazy"
            onError={() => setSourceIndex((prev) => prev + 1)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-elevated via-surface to-bg px-4 text-center">
            <Gamepad2 className="h-8 w-8 text-muted/70" aria-hidden="true" />
            <span className="line-clamp-2 font-heading text-xs font-medium text-muted">
              {game.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-1 font-heading text-base font-semibold tracking-tight text-ink transition-colors group-hover:text-primary">
          {game.title}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
          {hasMetacritic ? (
            <span
              className="inline-flex items-center gap-1 rounded border border-line bg-bg/70 px-2 py-1 font-mono text-xs font-semibold tabular-nums text-rating"
              title="Skor Metacritic"
            >
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {game.metacriticScore}
            </span>
          ) : hasSteam ? (
            <span
              className="inline-flex items-center gap-1 rounded border border-line bg-bg/70 px-2 py-1 font-mono text-xs font-semibold tabular-nums text-rating"
              title="Rating Steam"
            >
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {game.steamRatingPercent}%
            </span>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              PC Deal
            </span>
          )}

          <div className="inline-flex items-center overflow-hidden rounded-[2px] border border-line-strong bg-bg/90 font-mono tabular-nums">
            {savings > 0 && (
              <span className="bg-discount px-2 py-1 text-xs font-bold text-paper">
                -{savings}%
              </span>
            )}
            <div className="flex items-baseline gap-1.5 px-2.5 py-1">
              {savings > 0 && Number(game.normalPrice) > 0 && (
                <span className="text-[11px] text-muted line-through">
                  {formatUSD(game.normalPrice)}
                </span>
              )}
              <span
                className={`text-sm font-bold ${
                  isFree || savings > 0 ? 'text-discount-text' : 'text-ink'
                }`}
              >
                {isFree ? 'Gratis' : formatUSD(game.salePrice)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
