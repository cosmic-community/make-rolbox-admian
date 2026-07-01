import { createBucketClient } from '@cosmicjs/sdk'
import type { Player, GamePass, AdminCommand } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK errors
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metafield values that may be strings or legacy objects
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

// Players
export async function getPlayers(): Promise<Player[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'players' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Player[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch players')
  }
}

export async function getPlayer(slug: string): Promise<Player | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'players', slug })
      .depth(1)
    return (response.object as Player) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch player')
  }
}

// Game Passes
export async function getGamePasses(): Promise<GamePass[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'game-passes' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as GamePass[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch game passes')
  }
}

export async function getGamePass(slug: string): Promise<GamePass | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'game-passes', slug })
      .depth(1)
    return (response.object as GamePass) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch game pass')
  }
}

// Admin Commands
export async function getAdminCommands(): Promise<AdminCommand[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'admin-commands' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as AdminCommand[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch admin commands')
  }
}