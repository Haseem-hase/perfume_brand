import type { SanityImageObject } from '@sanity/image-url'

export type PerfumeImage = Omit<SanityImageObject, 'asset'> & {
  _key?: string
  _type?: 'perfumeImage' | 'image'
  asset?: SanityImageObject['asset']
  altText?: string | null
}

export const PERFUME_GENDERS = ['him', 'her', 'unisex'] as const

export type PerfumeGender = (typeof PERFUME_GENDERS)[number]

export interface PerfumeCategory {
  _id: string
  name: string
  slug: string
}

export interface PerfumeVariant {
  _key: string
  size: string
  price: number
  originalPrice: number | null
}

export interface PerfumeTabSection {
  _key: string
  heading: string
  content: string
}

export interface PerfumeTab {
  title: string
  subtitle: string | null
  sections: PerfumeTabSection[]
  additionalInfo: string | null
}

export interface PerfumeTabsContent {
  about: PerfumeTab | null
  ingredients: PerfumeTab | null
  reviews: PerfumeTab | null
  directionsForUse: PerfumeTab | null
}

export type PerfumeTabKey = keyof PerfumeTabsContent

export interface PerfumeListItem {
  _id: string
  name: string
  slug: string
  category: PerfumeCategory
  gender?: PerfumeGender | null
  shortDescription: string
  mainImage: PerfumeImage | null
  hoverImage: PerfumeImage | null
  defaultVariant: PerfumeVariant | null
  rating: number
  reviews: number
  displayOrder: number
  isActive: boolean
}

export interface PerfumeDetails extends PerfumeListItem {
  breadcrumbLabel: string
  longDescription: string
  variants: PerfumeVariant[]
  images: PerfumeImage[]
  tabImage: PerfumeImage | null
  tabsContent: PerfumeTabsContent
  relatedProducts: PerfumeListItem[]
}
