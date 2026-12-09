import { sanityClient } from '@/lib/sanity/client'
import {
  GET_ALL_PERFUMES,
  GET_PERFUMES_BY_CATEGORY,
  GET_PERFUME_DETAILS,
  GET_PERFUME_SLUGS,
} from '@/lib/sanity/queries/perfume.queries'
import type {
  PerfumeDetails,
  PerfumeListItem,
} from '@/types/perfume.types'

export const getAllPerfumes = async (): Promise<PerfumeListItem[]> => {
  return sanityClient.fetch<PerfumeListItem[]>(
    GET_ALL_PERFUMES,
    {},
    { cache: 'no-store' }
  )
}

export const getPerfumesByCategory = async (
  categorySlug: string
): Promise<PerfumeListItem[]> => {
  return sanityClient.fetch<PerfumeListItem[]>(
    GET_PERFUMES_BY_CATEGORY,
    { categorySlug },
    { cache: 'no-store' }
  )
}

export const getPerfumeDetails = async (
  slug: string
): Promise<PerfumeDetails | null> => {
  const perfume = await sanityClient.fetch<PerfumeDetails | null>(
    GET_PERFUME_DETAILS,
    { slug },
    { cache: 'no-store' }
  )

  if (!perfume) return null

  // Defensive null-guard, deduplication, and self-exclusion on related products
  const seenIds = new Set<string>()
  const relatedProducts = (perfume.relatedProducts ?? []).filter((product) => {
    if (!product || !product._id || product._id === perfume._id || seenIds.has(product._id)) {
      return false
    }
    seenIds.add(product._id)
    return true
  })

  return {
    ...perfume,
    relatedProducts,
  }
}

export const getPerfumeSlugs = async (): Promise<string[]> => {
  const result = await sanityClient.fetch<{ slug: string }[]>(
    GET_PERFUME_SLUGS,
    {},
    { cache: 'no-store' }
  )

  return result.map((item) => item.slug)
}
