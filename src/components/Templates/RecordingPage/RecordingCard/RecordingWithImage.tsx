import Link from '@/components/Content/Link'
import { decodeSanityAsset, hasContent, ionify } from '@/components/Content/helpers'
import Image from 'next/image'
import ActivityBar from './ActivityBar'
import PageTitle from '@/components/Content/PageTitle'
import PortableTextSection from '@/components/Content/PortableTextSection'
import BorderBox from '@/components/Content/BorderBox'

type Props = {
  recording: RecordingDocument
}

const RecordingImage = ({ image }: { image: ImageReference }) => {
  const imageAsset = decodeSanityAsset(image.asset)
  return (
    <Image src={imageAsset.url} width={imageAsset.width} alt={image.asset?.altText ?? ''} height={imageAsset.height} />
  )
}

export default function RecordingWithImage({ recording }: Props) {
  return (
    <article className='border-t first:border-t-0 border-offwhite pt-10 first:pt-0 text-offwhite'>
      <div className='flex flex-col sm:flex-row gap-y-4 gap-x-6'>
        {recording.image && (
          <div className='basis-1/2 flex flex-col gap-y-4'>
            <ActivityBar data={recording} className='sm:hidden' />
            <RecordingImage image={recording.image} />
          </div>
        )}
        <div className='basis-1/2 flex flex-col gap-y-4'>
          <div className='flex-1 flex flex-col gap-y-2'>
            <ActivityBar data={recording} className='hidden sm:flex' />
            {recording.title && (
              <PageTitle size={2} className='text-base xs:text-xl sm:text-2xl leading-10'>
                {recording.title}
              </PageTitle>
            )}
            {recording.content && hasContent(recording.content) && <PortableTextSection textSize='small' fontWeight='normal' content={recording.content} />}
          </div>

          {recording.link && (
            <div>
              <BorderBox hover={true} className='inline-flex'>
                <Link link={recording.link} className='px-6 uppercase' />
              </BorderBox>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}