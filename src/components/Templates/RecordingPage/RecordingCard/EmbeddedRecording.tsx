import { hasContent, prepareEmbedHtml } from '@/components/Content/helpers'
import ActivityBar from './ActivityBar'
import PageTitle from '@/components/Content/PageTitle'
import PortableTextSection from '@/components/Content/PortableTextSection'

type Props = {
  recording: RecordingDocument
}

export default function EmbeddedRecording({ recording }: Props) {
  return (
    <article className='text-offwhite flex flex-col gap-y-2 border-t first:border-t-0 border-offwhite pt-10 first:pt-0'>
      <div className='flex flex-col gap-y-4'>
        <ActivityBar data={recording} />
        {recording.embedHtml && (
          <div className={recording.embedHtmlAspectRatio ? 'relative aspect-video video-embed-container' : ''} dangerouslySetInnerHTML={{ __html: prepareEmbedHtml(recording.embedHtml) }} />
        )}
      </div>
      {recording.title && (
        <PageTitle size={2} className='text-2xl sm:text-4xl leading-10'>
          {recording.title}
        </PageTitle>
      )}
      {recording.content && hasContent(recording.content) && <PortableTextSection textSize='small' fontWeight='normal' content={recording.content} />}
    </article>
  )
}