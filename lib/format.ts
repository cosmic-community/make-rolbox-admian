export function formatNumber(value: unknown): string {
  const num = typeof value === 'number' ? value : Number(value)
  if (Number.isNaN(num)) return '0'
  return num.toLocaleString('en-US')
}

export function formatDate(value: unknown): string {
  if (!value || typeof value !== 'string') return 'Unknown'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Unknown'
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function rankColor(rank: string): string {
  switch (rank) {
    case 'Owner':
      return 'bg-accent-red/15 text-accent-red border border-accent-red/30'
    case 'Admin':
      return 'bg-brand/15 text-brand-light border border-brand/30'
    case 'Moderator':
      return 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30'
    case 'VIP':
      return 'bg-accent-yellow/15 text-accent-yellow border border-accent-yellow/30'
    default:
      return 'bg-surface-border/50 text-gray-300 border border-surface-border'
  }
}