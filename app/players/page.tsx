import { getPlayers } from '@/lib/cosmic'
import PlayerCard from '@/components/PlayerCard'

export const revalidate = 60

export default async function PlayersPage() {
  const players = await getPlayers()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Players</h1>
        <p className="mt-1 text-gray-400">
          {players.length} {players.length === 1 ? 'player' : 'players'} registered
        </p>
      </div>

      {players.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-surface-border bg-surface-card p-12 text-center">
          <p className="text-gray-400">No players found in your bucket.</p>
        </div>
      )}
    </div>
  )
}