import Link from 'next/link'
import { getPlayers, getGamePasses, getAdminCommands, getMetafieldValue } from '@/lib/cosmic'
import { formatNumber } from '@/lib/format'
import StatCard from '@/components/StatCard'
import PlayerCard from '@/components/PlayerCard'
import GamePassCard from '@/components/GamePassCard'

export const revalidate = 60

export default async function HomePage() {
  const [players, passes, commands] = await Promise.all([
    getPlayers(),
    getGamePasses(),
    getAdminCommands(),
  ])

  const bannedCount = players.filter((p) => p.metadata?.banned === true).length
  const totalCoins = players.reduce((sum, p) => {
    const coins = typeof p.metadata?.coins === 'number' ? p.metadata.coins : 0
    return sum + coins
  }, 0)

  const recentPlayers = players.slice(0, 6)
  const featuredPasses = passes.filter((p) => p.metadata?.active !== false).slice(0, 3)

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="overflow-hidden rounded-2xl border border-surface-border bg-surface-card p-8 sm:p-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Roblox Admin <span className="text-gradient">Control Hub</span>
          </h1>
          <p className="mt-4 text-gray-400">
            Manage your game&apos;s players, game passes, and admin commands from one
            centralized, modern dashboard.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/players"
              className="rounded-lg gradient-brand px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              View Players
            </Link>
            <Link
              href="/admin-commands"
              className="rounded-lg border border-surface-border bg-surface px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-surface-hover"
            >
              Command Reference
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Players" value={formatNumber(players.length)} icon="👤" accent="bg-brand/15 text-brand-light" />
        <StatCard label="Game Passes" value={formatNumber(passes.length)} icon="🛍️" accent="bg-accent-cyan/15 text-accent-cyan" />
        <StatCard label="Admin Commands" value={formatNumber(commands.length)} icon="⚡" accent="bg-accent-yellow/15 text-accent-yellow" />
        <StatCard label="Banned Players" value={formatNumber(bannedCount)} icon="🚫" accent="bg-accent-red/15 text-accent-red" />
      </section>

      <section className="rounded-xl border border-surface-border bg-surface-card p-6">
        <p className="text-sm font-medium text-gray-400">Total Coins in Economy</p>
        <p className="mt-1 text-3xl font-bold text-accent-green">🪙 {formatNumber(totalCoins)}</p>
      </section>

      {/* Recent Players */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Recent Players</h2>
          <Link href="/players" className="text-sm font-medium text-brand-light hover:text-brand">
            View all →
          </Link>
        </div>
        {recentPlayers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No players found.</p>
        )}
      </section>

      {/* Featured Passes */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Featured Game Passes</h2>
          <Link href="/game-passes" className="text-sm font-medium text-brand-light hover:text-brand">
            View all →
          </Link>
        </div>
        {featuredPasses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPasses.map((pass) => (
              <GamePassCard key={pass.id} pass={pass} />
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No game passes found.</p>
        )}
      </section>
    </div>
  )
}