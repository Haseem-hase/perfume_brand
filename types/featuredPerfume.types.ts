import type { PerfumeImage } from './perfume.types'

export interface FeaturedPerfume {
  _id: string
  slug: string
  name: string
  price: number | null
  mainImage: PerfumeImage | null
  hoverImage: PerfumeImage | null
  displayOrder: number
  isActive: boolean
}

export interface PopularProduct extends FeaturedPerfume {
  shortDescription: string
}

export interface RatedFeaturedPerfume extends FeaturedPerfume {
  rating: number
  reviews: number
}

export type BestSeller = RatedFeaturedPerfume

export type SignatureFavorite = RatedFeaturedPerfume
