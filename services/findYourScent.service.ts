import { sanityClient } from '@/lib/sanity/client'
import { GET_FIND_YOUR_SCENT_PERFUMES } from '@/lib/sanity/queries/findYourScent.queries'
import type { FindYourScentPerfumeDoc } from '@/types/findYourScent.types'

export async function getFindYourScentPerfumes(): Promise<FindYourScentPerfumeDoc[]> {
  return sanityClient.fetch<FindYourScentPerfumeDoc[]>(
    GET_FIND_YOUR_SCENT_PERFUMES,
    {},
    { cache: 'no-store' }
  )
}
