import Link from 'next/link'
import type { GamePass } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatNumber } from '@/lib/format'

interface GamePassCardProps {
  pass: GamePass
}

export default function GamePassCard({ pass }: GamePassCardProps) {
  const name = getMetafieldValue(pass.metadata?.name) || pass.title
  const description = getMetafieldValue(pass.metadata?.description)
  const passType = getMetafieldValue(pass.metadata?.pass_type)
  const price = formatNumber(pass.metadata?.price_robux)
  const active = pass.metadata?.active !== false
  const icon = pass.metadata?.icon?.imgix_url

  return (
    <Link
      href={`/game-passes/${pass.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-surface-border bg-surface-card transition-all hover:border-brand/50"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-surface-border">
        {icon ? (
          <img
            src={`${icon}?w=600&h=338&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={169}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">🎮</div>
        )}
        {!active && (
          <span className="absolute right-2 top-2 rounded bg-surface/90 px-2 py-1 text-xs font-medium text-gray-300">
            Inactive
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-white group-hover:text-brand-light">{name}</h3>
          {passType && (
            <span className="flex-shrink-0 rounded bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand-light">
              {passType}
            </span>
          )}
        </div>
        {description && (
          <p className="mt-2 line-clamp-2 text-sm text-gray-400">{description}</p>
        )}
        <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-accent-green">
          <span>R$</span>
          <span>{price}</span>
        </div>
      </div>
    </Link>
  )
}