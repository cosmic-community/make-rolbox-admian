// app/game-passes/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getGamePass, getMetafieldValue } from '@/lib/cosmic'
import { formatNumber } from '@/lib/format'

export const revalidate = 60

export default async function GamePassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const pass = await getGamePass(slug)

  if (!pass) {
    notFound()
  }

  const name = getMetafieldValue(pass.metadata?.name) || pass.title
  const description = getMetafieldValue(pass.metadata?.description)
  const passType = getMetafieldValue(pass.metadata?.pass_type)
  const price = formatNumber(pass.metadata?.price_robux)
  const active = pass.metadata?.active !== false
  const icon = pass.metadata?.icon?.imgix_url

  return (
    <div className="space-y-6">
      <Link href="/game-passes" className="inline-flex items-center text-sm text-brand-light hover:text-brand">
        ← Back to game passes
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface-card">
          {icon ? (
            <img
              src={`${icon}?w=1200&h=675&fit=crop&auto=format,compress`}
              alt={name}
              width={600}
              height={338}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center text-6xl">🎮</div>
          )}
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-white">{name}</h1>
            {passType && (
              <span className="rounded bg-brand/15 px-3 py-1 text-sm font-medium text-brand-light">
                {passType}
              </span>
            )}
            {!active && (
              <span className="rounded bg-surface-border/50 px-3 py-1 text-sm font-medium text-gray-300">
                Inactive
              </span>
            )}
          </div>

          {description && <p className="mt-4 text-gray-300">{description}</p>}

          <div className="mt-6 rounded-lg border border-accent-green/30 bg-accent-green/10 p-4">
            <p className="text-sm font-medium text-gray-400">Price</p>
            <p className="mt-1 text-2xl font-bold text-accent-green">R$ {price}</p>
          </div>
        </div>
      </div>
    </div>
  )
}