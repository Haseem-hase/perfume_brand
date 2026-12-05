import { sanityClient } from '@/lib/sanity/client'
import {
  GET_BEST_SELLERS,
  GET_POPULAR_PRODUCTS,
  GET_SIGNATURE_FAVORITES,
} from '@/lib/sanity/queries/featuredPerfume.queries'
import type {
  BestSeller,
  PopularProduct,
  SignatureFavorite,
} from '@/types/featuredPerfume.types'

export async function getPopularProducts(): Promise<PopularProduct[]> {
  return sanityClient.fetch<PopularProduct[]>(
    GET_POPULAR_PRODUCTS,
    {},
    { cache: 'no-store' }
  )
}

export async function getBestSellers(): Promise<BestSeller[]> {
  return sanityClient.fetch<BestSeller[]>(
    GET_BEST_SELLERS,
    {},
    { cache: 'no-store' }
  )
}

export async function getSignatureFavorites(): Promise<SignatureFavorite[]> {
  return sanityClient.fetch<SignatureFavorite[]>(
    GET_SIGNATURE_FAVORITES,
    {},
    { cache: 'no-store' }
  )
}
