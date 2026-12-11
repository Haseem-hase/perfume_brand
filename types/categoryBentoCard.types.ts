import type { PerfumeImage } from './perfume.types'

export interface CategoryBentoCard {
  _id: string
  title: string
  image: PerfumeImage
  perfumeSlug: string
  displayOrder: number
  isActive: boolean
}
