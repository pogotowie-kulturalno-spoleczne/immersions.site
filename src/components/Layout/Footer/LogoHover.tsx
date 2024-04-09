import { decodeSanityAsset } from '@/components/Content/helpers';
import Image from 'next/image';

type Props = {
  image: ImageAsset
  hoverImage: ImageAsset
  alt: string
  className?: string
}

const LogoHover = ({ image, hoverImage, alt, className = '' }: Props) => {
  const imageAsset = decodeSanityAsset(image)
  const hoverImageAsset = decodeSanityAsset(hoverImage)
  return (
    <div className={`relative group`}>
      <Image src={imageAsset.url} width={imageAsset.width} height={imageAsset.height} alt={alt} className={`${className} group-hover:opacity-0 max-w-full`} />
      <Image src={hoverImageAsset.url} loading='eager' width={imageAsset.width} height={imageAsset.height} alt={alt} className={`${className} absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0`} />
    </div>
  );
};

export default LogoHover