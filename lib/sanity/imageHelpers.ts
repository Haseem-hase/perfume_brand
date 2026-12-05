import { urlFor } from '@/lib/sanity/image'
import type { PerfumeImage } from '@/types/perfume.types'

/**
 * Safely extract a Sanity asset reference from an image object.
 */
export function getImageAssetRef(
  image: PerfumeImage | null | undefined
): string | null {
  if (!image?.asset) return null
  if ('_ref' in image.asset && typeof image.asset._ref === 'string') {
    return image.asset._ref || null
  }
  if ('_id' in image.asset && typeof image.asset._id === 'string') {
    return image.asset._id || null
  }
  return null
}

/**
 * Deduplicate an image array by Sanity asset reference while preserving order.
 */
export function deduplicateSanityImages(
  images: (PerfumeImage | null | undefined)[]
): PerfumeImage[] {
  const seenRefs = new Set<string>()
  const uniqueImages: PerfumeImage[] = []

  for (const image of images) {
    const ref = getImageAssetRef(image)
    if (!ref || !image || seenRefs.has(ref)) continue
    seenRefs.add(ref)
    uniqueImages.push(image)
  }

  return uniqueImages
}

/**
 * Generate an optimized Sanity CDN URL using the shared `urlFor` builder.
 */
export function buildSanityImageUrl(
  image: PerfumeImage | null | undefined,
  {
    width,
    height,
    quality = 80,
  }: { width: number; height: number; quality?: number }
): string | null {
  if (!getImageAssetRef(image) || !image) return null

  return urlFor(image)
    .width(width)
    .height(height)
    .fit('crop')
    .quality(quality)
    .auto('format')
    .url()
}
