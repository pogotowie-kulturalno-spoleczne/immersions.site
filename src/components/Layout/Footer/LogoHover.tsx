import Image from 'next/image';

type Props = {
  image: ImageAsset
  hoverImage: ImageAsset
  alt: string
  className?: string
}

export const decodeSanityAsset = (assetObject: ImageAsset): any|undefined => {
  const id = assetObject?._id || assetObject?._ref
  const url = assetObject?.url
  const pattern = /^image-([a-f\d]+)-(\d+x\d+)-(\w+)$/
  const match = pattern.exec(id)
  if (match) {
    const [assetId, id, dimensions, format] = match;
    const [width, height] = dimensions.split("x").map(v => parseInt(v, 10))
    return {
      assetId,
      width,
      height,
      format,
      url
    }
  }
}

const LogoHover = ({ image, hoverImage, alt, className = '' }: Props) => {
  const imageAsset = decodeSanityAsset(image)
  const hoverImageAsset = decodeSanityAsset(hoverImage)
  return (
    <div className={`relative group`}>
      <Image src={imageAsset.url} width={imageAsset.width} height={imageAsset.height} alt={alt} className={`${className} group-hover:opacity-0 max-w-full`} />
      <Image src={hoverImageAsset.url} width={imageAsset.width} height={imageAsset.height} alt={alt} className={`${className} absolute group-hover:opacity-100 opacity-0 top-0 right-0 bottom-0 left-0`} />
    </div>
  );
};

export default LogoHover