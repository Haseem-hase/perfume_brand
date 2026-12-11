import type { SanityImageObject } from '@sanity/image-url'

export interface Category {
  _id: string
  name: string
  slug: string
  description: string

  image: SanityImageObject & {
    altText?: string
  }

  displayOrder: number
  isActive: boolean
}

export interface CategoryNoteProfile {
  _id: string
  name: string
  slug: string
  image: SanityImageObject
  displayOrder: number
}