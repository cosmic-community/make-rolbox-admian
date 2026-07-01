import { getGamePasses } from '@/lib/cosmic'
import GamePassCard from '@/components/GamePassCard'

export const revalidate = 60

export default async function GamePassesPage() {
  const passes = await getGamePasses()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Game Passes</h1>
        <p className="mt-1 text-gray-400">
          {passes.length} {passes.length === 1 ? 'pass' : 'passes'} available
        </p>
      </div>

      {passes.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {passes.map((pass) => (
            <GamePassCard key={pass.id} pass={pass} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-surface-border bg-surface-card p-12 text-center">
          <p className="text-gray-400">No game passes found in your bucket.</p>
        </div>
      )}
    </div>
  )
}