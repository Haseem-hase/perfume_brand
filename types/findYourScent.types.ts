import type { PerfumeImage } from './perfume.types'

export interface FindYourScentPerfumeDoc {
  _id: string
  name: string
  image: PerfumeImage
  glow: string
  perfumeSlug: string | null
  displayOrder: number
  isActive: boolean
}

export interface CarouselPerfume {
  id: string
  name: string
  glow: string
  image: string
  perfumeSlug?: string | null
}
