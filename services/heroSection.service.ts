import { sanityClient } from '@/lib/sanity/client'
import { GET_HERO_BANNERS } from '@/lib/sanity/queries/heroSection.queries'
import type { HeroBanner } from '@/types/heroSection.types'

export async function getHeroBanners(): Promise<HeroBanner[]> {
  return sanityClient.fetch<HeroBanner[]>(
    GET_HERO_BANNERS,
    {},
    { cache: 'no-store' }
  )
}
