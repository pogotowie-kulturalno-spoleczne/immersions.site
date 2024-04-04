import PreviewProvider from '@/src/components/PreviewProvider'
import EventPageComponent from '@/src/components/templates/EventPage'
import EventPagePreview from '@/src/components/templates/EventPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { eventPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { buildTitle, notFoundMetadata } from '@/src/helpers'

const getData = async () => {
  return await sanityFetch<EventPage>({
    query: eventPageQuery,
    tags: ['eventPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return notFoundMetadata()
  }
  return {
    title: buildTitle(data.page?.title ?? 'Events'),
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
        <EventPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <EventPageComponent data={data} />
}
