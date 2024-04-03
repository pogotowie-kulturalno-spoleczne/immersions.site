'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import ActivityPage from './index'
import { activityPageQuery } from '@/../studio/lib/queries'

const ActivityPagePreview = ({
  data: serverData,
}: {
  data: ActivityPage
}) => {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    activityPageQuery,
    params,
  )

  return <ActivityPage data={data} />
}

export default ActivityPagePreview
