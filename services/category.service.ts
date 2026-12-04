import { sanityClient } from '@/lib/sanity/client'
import { GET_ALL_CATEGORIES } from '@/lib/sanity/queries/category.queries'
import type { Category } from '@/types/category.types'

export const getAllCategories = async (): Promise<Category[]> => {
  try {
    const categories = await sanityClient.fetch<Category[]>(
      GET_ALL_CATEGORIES
    )

    return categories
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    throw error
  }
}