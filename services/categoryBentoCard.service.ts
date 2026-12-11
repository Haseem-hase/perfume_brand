import { sanityClient } from '@/lib/sanity/client'
import { GET_CATEGORY_BENTO_CARDS } from '@/lib/sanity/queries/categoryBentoCard.queries'
import type { CategoryBentoCard } from '@/types/categoryBentoCard.types'

export async function getCategoryBentoCards(): Promise<CategoryBentoCard[]> {
  return sanityClient.fetch<CategoryBentoCard[]>(
    GET_CATEGORY_BENTO_CARDS,
    {},
    { cache: 'no-store' }
  )
}
