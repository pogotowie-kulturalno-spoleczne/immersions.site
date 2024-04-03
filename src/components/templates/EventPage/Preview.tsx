'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import EventPage from './index'
import { eventPageQuery } from '@/../studio/lib/queries'

const EventPagePreview = ({
  data: serverData,
}: {
  data: EventPage
}) => {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    eventPageQuery,
    params,
  )

  return <EventPage data={data} />
}

export default EventPagePreview
