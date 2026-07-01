import Link from 'next/link'
import type { Player } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatNumber, rankColor } from '@/lib/format'

interface PlayerCardProps {
  player: Player
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const username = getMetafieldValue(player.metadata?.username) || player.title
  const rank = getMetafieldValue(player.metadata?.rank) || 'Player'
  const banned = player.metadata?.banned === true
  const coins = formatNumber(player.metadata?.coins)
  const avatar = player.metadata?.avatar?.imgix_url

  return (
    <Link
      href={`/players/${player.slug}`}
      className="group flex items-center gap-4 rounded-xl border border-surface-border bg-surface-card p-4 transition-all hover:border-brand/50 hover:bg-surface-hover"
    >
      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg bg-surface-border">
        {avatar ? (
          <img
            src={`${avatar}?w=112&h=112&fit=crop&auto=format,compress`}
            alt={username}
            width={56}
            height={56}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xl font-bold text-gray-500">
            {username.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-semibold text-white group-hover:text-brand-light">
            {username}
          </p>
          {banned && (
            <span className="rounded bg-accent-red/15 px-1.5 py-0.5 text-xs font-medium text-accent-red">
              Banned
            </span>
          )}
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className={`rounded px-2 py-0.5 text-xs font-medium ${rankColor(rank)}`}>
            {rank}
          </span>
          <span className="text-xs text-gray-400">🪙 {coins}</span>
        </div>
      </div>
    </Link>
  )
}