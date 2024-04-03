'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import RecordingPage from './index'
import { recordingPageQuery } from '@/../studio/lib/queries'

export default function RecordingPagePreview ({
  data: serverData,
}: {
  data: RecordingPage
}) {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    recordingPageQuery,
    params,
  )

  return <RecordingPage data={data} />
}
