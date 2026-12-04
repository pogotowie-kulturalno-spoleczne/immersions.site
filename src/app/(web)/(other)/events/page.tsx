import PreviewProvider from '@/components/PreviewProvider'
import EventPageComponent from '@/components/Templates/EventPage'
import EventPagePreview from '@/components/Templates/EventPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { eventPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { generatePageMetadata, generateNotFoundMetadata } from '@/helpers'

const getData = async () => {
  return await sanityFetch<EventPage>({
    query: eventPageQuery,
    tags: ['eventPage'],
    revalidate: 3600, // upcoming/past split depends on the current date
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return generateNotFoundMetadata()
  }
  return generatePageMetadata(data, 'Events')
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
        <EventPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <EventPageComponent data={data} />
}
