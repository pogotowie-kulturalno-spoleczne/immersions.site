import Image from 'next/image'
import { SanityAsset } from '@sanity/image-url/lib/types/types';
import imageUrlBuilder from '@sanity/image-url'
import { client } from '@/studio/lib/client';
import { ImageUrlBuilder } from '@sanity/image-url/lib/types/builder';
import { decodeSanityAsset } from '@/components/Content/helpers';

type Props = {
  partner: SinglePartnerDocument
  className?: string
}

const urlFor = (source: SanityAsset): ImageUrlBuilder => {
  const builder = imageUrlBuilder(client)
  return builder.image(source)
}

export default function PartnerImage({ partner, className = '' }: Props) {
  const { title, logoHover: image } = partner
  const decoded = decodeSanityAsset(image?.asset)
  const url = urlFor(image).width(2400).fit('max').auto('format').url()
  return (
    <Image 
      src={url}
      loading='eager'
      priority={true} 
      alt={`${partner.title} logo`}
      title={image?.asset.title ?? ''}
      width={decoded.width} 
      height={decoded.height} 
      className={`${className} w-auto`}
    />
  )
}
