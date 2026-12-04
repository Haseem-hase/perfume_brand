import { createImageUrlBuilder } from '@sanity/image-url'
import { sanityClient } from './client'

const builder = createImageUrlBuilder(sanityClient)

type ImageSource = Parameters<typeof builder.image>[0]

export const urlFor = (source: ImageSource) => {
  return builder.image(source)
}