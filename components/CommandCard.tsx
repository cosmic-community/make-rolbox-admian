import type { AdminCommand } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { rankColor } from '@/lib/format'

interface CommandCardProps {
  command: AdminCommand
}

export default function CommandCard({ command }: CommandCardProps) {
  const name = getMetafieldValue(command.metadata?.command_name) || command.title
  const syntax = getMetafieldValue(command.metadata?.syntax)
  const description = getMetafieldValue(command.metadata?.description)
  const rank = getMetafieldValue(command.metadata?.required_rank) || 'Admin'
  const category = getMetafieldValue(command.metadata?.category)

  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-5 transition-colors hover:border-brand/50">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-accent-cyan">⚡</span>
          <h3 className="font-semibold text-white">{name}</h3>
        </div>
        <span className={`flex-shrink-0 rounded px-2 py-0.5 text-xs font-medium ${rankColor(rank)}`}>
          {rank}
        </span>
      </div>
      {syntax && (
        <code className="mt-3 block rounded-lg border border-surface-border bg-surface px-3 py-2 font-mono text-sm text-brand-light">
          {syntax}
        </code>
      )}
      {description && <p className="mt-3 text-sm text-gray-400">{description}</p>}
      {category && (
        <span className="mt-3 inline-block rounded bg-surface-border/50 px-2 py-0.5 text-xs font-medium text-gray-300">
          {category}
        </span>
      )}
    </div>
  )
}