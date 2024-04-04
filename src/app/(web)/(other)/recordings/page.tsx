import PreviewProvider from '@/src/components/PreviewProvider'
import RecordingPageComponent from '@/src/components/templates/RecordingPage'
import RecordingPagePreview from '@/src/components/templates/RecordingPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { recordingPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { buildTitle, notFoundMetadata } from '@/src/helpers'

const getData = async () => {
  return await sanityFetch<RecordingPage>({
    query: recordingPageQuery,
    tags: ['recordingPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return notFoundMetadata()
  }
  return {
    title: buildTitle(data.page?.title ?? 'Recordings'),
  }
}

export default async function Page() {
  const data = await getData()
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
