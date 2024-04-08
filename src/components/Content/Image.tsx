import imageUrlBuilder from '@sanity/image-url'
import { ImageUrlBuilder } from '@sanity/image-url/lib/types/builder'
import { SanityAsset } from '@sanity/image-url/lib/types/types'
import NextImage from 'next/image'
import { client } from '@/studio/lib/client'
import { decodeSanityAsset } from './helpers'

const urlFor = (source: SanityAsset): ImageUrlBuilder => {
  const builder = imageUrlBuilder(client)
  return builder.image(source)
}

export const Image = ({ value }: { value: SanityAsset }) => {
  const decoded = decodeSanityAsset(value?.asset)
  const builder = imageUrlBuilder(client)
  console.log('a', builder.image(value).url())
  const url = urlFor(value).width(2400).fit('max').auto('format').url()
  return <NextImage 
    src={url}
    priority={true} 
    alt={decoded.alt} 
    title={decoded.title}
    width={decoded.width} 
    height={decoded.height} 
  />
}