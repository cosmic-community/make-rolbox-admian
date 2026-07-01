import { getAdminCommands, getMetafieldValue } from '@/lib/cosmic'
import CommandCard from '@/components/CommandCard'
import type { AdminCommand } from '@/types'

export const revalidate = 60

export default async function AdminCommandsPage() {
  const commands = await getAdminCommands()

  // Group commands by category
  const grouped: Record<string, AdminCommand[]> = {}
  for (const command of commands) {
    const category = getMetafieldValue(command.metadata?.category) || 'Other'
    if (!grouped[category]) {
      grouped[category] = []
    }
    const bucket = grouped[category]
    if (bucket) {
      bucket.push(command)
    }
  }

  const categories = Object.keys(grouped).sort()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Commands</h1>
        <p className="mt-1 text-gray-400">
          {commands.length} {commands.length === 1 ? 'command' : 'commands'} in the reference
        </p>
      </div>

      {commands.length > 0 ? (
        <div className="space-y-10">
          {categories.map((category) => {
            const items = grouped[category]
            if (!items || items.length === 0) {
              return null
            }
            return (
              <section key={category}>
                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                  <span className="text-brand-light">#</span> {category}
                  <span className="text-sm font-normal text-gray-500">({items.length})</span>
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((command) => (
                    <CommandCard key={command.id} command={command} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-surface-border bg-surface-card p-12 text-center">
          <p className="text-gray-400">No admin commands found in your bucket.</p>
        </div>
      )}
    </div>
  )
}