import { createBucketClient } from '@cosmicjs/sdk'
import type { HeroSection, Navbar } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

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

export async function getHeroSection(): Promise<HeroSection | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'hero-section' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as HeroSection
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch hero section')
  }
}

export async function getNavbar(): Promise<Navbar | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'navbar' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as Navbar
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch navbar')
  }
}