import { unstable_rethrow } from 'next/navigation'
import { sanityClient } from '@/lib/sanity/client'
import {
  GET_ALL_CATEGORIES,
  GET_CATEGORY_NOTE_PROFILES,
} from '@/lib/sanity/queries/category.queries'
import type { Category, CategoryNoteProfile } from '@/types/category.types'

export const getAllCategories = async (): Promise<Category[]> => {
  try {
    const categories = await sanityClient.fetch<Category[]>(
      GET_ALL_CATEGORIES
    )

    return categories
  } catch (error) {
    unstable_rethrow(error)
    console.error('Failed to fetch categories:', error)
    throw error
  }
}

export const getCategoryNoteProfiles = async (): Promise<CategoryNoteProfile[]> => {
  try {
    const categories = await sanityClient.fetch<CategoryNoteProfile[]>(
      GET_CATEGORY_NOTE_PROFILES
    )

    return [...categories].sort(
      (a, b) =>
        (a.displayOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.displayOrder ?? Number.MAX_SAFE_INTEGER)
    )
  } catch (error) {
    unstable_rethrow(error)
    console.error('Failed to fetch category note profiles:', error)
    return []
  }
}