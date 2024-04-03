import PreviewProvider from '@/components/PreviewProvider'
import EventPageComponent from '@/components/templates/EventPage'
import EventPagePreview from '@/components/templates/EventPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { eventPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

export default async function Page() {
  const data = await sanityFetch<EventPage>({
    query: eventPageQuery,
    tags: ['eventPage'],
  })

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
