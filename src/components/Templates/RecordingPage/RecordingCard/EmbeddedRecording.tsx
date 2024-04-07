import BorderBox from '@/components/Content/BorderBox'
import { ionify } from '@/components/Content/helpers'
import dayjs from 'dayjs'
import ActivityBar from './ActivityBar'

type Props = {
  recording: RecordingDocument
}

export default function EmbeddedRecording({ recording }: Props) {
  return (
    <article className='text-offwhite flex flex-col gap-y-2 border-t first:border-t-0 border-offwhite pt-10 first:pt-0'>
      <div className='flex flex-col gap-y-4'>
        <ActivityBar data={recording} />
        {recording.embedHtml && (
          <div dangerouslySetInnerHTML={{ __html: recording.embedHtml }} />
        )}
      </div>
      <h2 className='font-euro-technic-extended text-2xl sm:text-4xl leading-10 uppercase'>
        {recording.title}
      </h2>
    </article>
  )
}