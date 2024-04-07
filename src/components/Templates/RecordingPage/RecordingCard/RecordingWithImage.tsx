import BorderBox from '@/components/Content/BorderBox'
import Link from '@/components/Content/Link'
import { decodeSanityAsset, ionify } from '@/components/Content/helpers'
import dayjs from 'dayjs'
import Image from 'next/image'
import ActivityBar from './ActivityBar'

type Props = {
  recording: RecordingDocument
}

const RecordingImage = ({ image }: { image: ImageReference }) => {
  const imageAsset = decodeSanityAsset(image.asset)
  return (
    <Image src={imageAsset.url} width={imageAsset.width} alt='hehe' height={imageAsset.height} />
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
              <h2 className='font-euro-technic-extended text-base xs:text-xl sm:text-2xl leading-10 uppercase'>
                {recording.title}
              </h2>
            )}
            {recording.content && (
              <p>{recording.content}</p>
            )}
          </div>

          {recording.link && (
            <div>
              <Link link={recording.link} className='px-6 border border-offwhite rounded-full text-offwhite' />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}