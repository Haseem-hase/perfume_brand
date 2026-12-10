import type { PerfumeImage } from './perfume.types'

export interface HeroBanner {
  _id: string
  image: PerfumeImage
  displayOrder: number
  isActive: boolean
}
