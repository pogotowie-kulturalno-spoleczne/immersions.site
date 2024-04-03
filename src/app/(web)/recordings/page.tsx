import PreviewProvider from '@/components/PreviewProvider'
import RecordingPageComponent from '@/components/templates/RecordingPage'
import RecordingPagePreview from '@/components/templates/RecordingPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { recordingPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

export default async function Page() {
  const data = await sanityFetch<RecordingPage>({
    query: recordingPageQuery,
    tags: ['recordingPage'],
  })

  if (!data) {
    return notFound()
  }

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <RecordingPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <RecordingPageComponent data={data} />
}
