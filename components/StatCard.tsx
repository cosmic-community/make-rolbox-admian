interface StatCardProps {
  label: string
  value: string
  icon: string
  accent: string
}

export default function StatCard({ label, value, icon, accent }: StatCardProps) {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-5 transition-colors hover:border-brand/50">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{label}</p>
          <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-lg text-2xl ${accent}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}