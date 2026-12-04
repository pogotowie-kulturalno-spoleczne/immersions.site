import PreviewProvider from '@/components/PreviewProvider'
import RecordingPageComponent from '@/components/Templates/RecordingPage'
import RecordingPagePreview from '@/components/Templates/RecordingPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { recordingPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { generatePageMetadata, generateNotFoundMetadata } from '@/helpers'

const getData = async () => {
  return await sanityFetch<RecordingPage>({
    query: recordingPageQuery,
    tags: ['recordingPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return generateNotFoundMetadata()
  }
  return generatePageMetadata(data, 'Recordings')
}

export default async function Page() {
  const data = await getData()
  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = (await draftMode()).isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <RecordingPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <RecordingPageComponent data={data} />
}
