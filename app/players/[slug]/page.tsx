// app/players/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPlayer, getMetafieldValue } from '@/lib/cosmic'
import { formatNumber, formatDate, rankColor } from '@/lib/format'

export const revalidate = 60

export default async function PlayerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const player = await getPlayer(slug)

  if (!player) {
    notFound()
  }

  const username = getMetafieldValue(player.metadata?.username) || player.title
  const robloxId = getMetafieldValue(player.metadata?.roblox_user_id)
  const rank = getMetafieldValue(player.metadata?.rank) || 'Player'
  const banned = player.metadata?.banned === true
  const banReason = getMetafieldValue(player.metadata?.ban_reason)
  const coins = formatNumber(player.metadata?.coins)
  const joinDate = formatDate(player.metadata?.join_date)
  const avatar = player.metadata?.avatar?.imgix_url

  return (
    <div className="space-y-6">
      <Link href="/players" className="inline-flex items-center text-sm text-brand-light hover:text-brand">
        ← Back to players
      </Link>

      <div className="rounded-2xl border border-surface-border bg-surface-card p-6 sm:p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <div className="h-32 w-32 flex-shrink-0 overflow-hidden rounded-2xl bg-surface-border">
            {avatar ? (
              <img
                src={`${avatar}?w=256&h=256&fit=crop&auto=format,compress`}
                alt={username}
                width={128}
                height={128}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-gray-500">
                {username.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <h1 className="text-2xl font-bold text-white">{username}</h1>
              <span className={`rounded px-3 py-1 text-sm font-medium ${rankColor(rank)}`}>
                {rank}
              </span>
              {banned && (
                <span className="rounded bg-accent-red/15 px-3 py-1 text-sm font-medium text-accent-red">
                  Banned
                </span>
              )}
            </div>

            {robloxId && (
              <p className="mt-2 text-sm text-gray-400">Roblox User ID: {robloxId}</p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-4 sm:max-w-md">
              <div className="rounded-lg border border-surface-border bg-surface p-4">
                <p className="text-xs font-medium text-gray-400">Coins</p>
                <p className="mt-1 text-lg font-bold text-accent-green">🪙 {coins}</p>
              </div>
              <div className="rounded-lg border border-surface-border bg-surface p-4">
                <p className="text-xs font-medium text-gray-400">Joined</p>
                <p className="mt-1 text-lg font-bold text-white">{joinDate}</p>
              </div>
            </div>
          </div>
        </div>

        {banned && banReason && (
          <div className="mt-6 rounded-lg border border-accent-red/30 bg-accent-red/10 p-4">
            <p className="text-sm font-medium text-accent-red">Ban Reason</p>
            <p className="mt-1 text-sm text-gray-300">{banReason}</p>
          </div>
        )}
      </div>
    </div>
  )
}