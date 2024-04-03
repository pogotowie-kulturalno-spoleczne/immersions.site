import PreviewProvider from '@/components/PreviewProvider'
import RecordingPageComponent from '@/components/templates/RecordingPage'
import RecordingPagePreview from '@/components/templates/RecordingPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { recordingPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { buildTitle } from '@/helpers'

export const metadata: Metadata = { title: '' }

export default async function Page() {
  const data = await sanityFetch<RecordingPage>({
    query: recordingPageQuery,
    tags: ['recordingPage'],
  })

  if (!data) {
    return notFound()
  }

  metadata.title = buildTitle(data.page?.title ?? 'Recordings')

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
