import NextImage from 'next/image';
import PageTitle from './PageTitle';
import { decodeSanityAsset } from './helpers';
import { SanityAsset } from '@sanity/image-url/lib/types/types';
import imageUrlBuilder from '@sanity/image-url'
import { client } from '@/studio/lib/client';
import { ImageUrlBuilder } from '@sanity/image-url/lib/types/builder';
import styles from './PortableTextSection/PortableTextSection.module.scss'

type Props = {
  value: LogoHeader
}

const urlFor = (source: SanityAsset): ImageUrlBuilder => {
  const builder = imageUrlBuilder(client)
  return builder.image(source)
}

export default function Logoheader({ value }: Props) {
  const { logo, title, size = 1 } = value
  const decoded = decodeSanityAsset(logo?.asset)
  const url = urlFor(logo).width(2400).fit('max').auto('format').url()
  return (
    <div className={`${styles.logoheader} flex flex-col xs:flex-row items-center gap-y-4 gap-x-3`}>
      <NextImage 
        src={url}
        priority={true} 
        alt={logo?.asset.altText ?? ''} 
        title={logo?.asset.title ?? ''}
        width={decoded.width} 
        height={decoded.height} 
        className='h-[3rem] pt-0.5 w-auto'
      />
      <PageTitle className='mt-0' title={title} size={size} />
    </div>
  )
}