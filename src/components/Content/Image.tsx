import { createImageUrlBuilder as imageUrlBuilder } from '@sanity/image-url'
import type { ImageUrlBuilder } from '@sanity/image-url'
import type { SanityAsset } from '@sanity/image-url'
import NextImage from 'next/image'
import { client } from '@/studio/lib/client'
import { decodeSanityAsset } from './helpers'

const urlFor = (source: SanityAsset): ImageUrlBuilder => {
  const builder = imageUrlBuilder(client)
  return builder.image(source)
}

export const Image = ({ value }: { value: SanityAsset }) => {
  const decoded = decodeSanityAsset(value?.asset)
  const url = urlFor(value).width(2400).fit('max').auto('format').url()
  return <NextImage 
    src={url}
    sizes='(max-width: 896px) 100vw, 896px'
    alt={value.asset?.altText ?? ''} 
    title={value.asset?.title ?? ''}
    width={decoded.width} 
    height={decoded.height} 
  />
}