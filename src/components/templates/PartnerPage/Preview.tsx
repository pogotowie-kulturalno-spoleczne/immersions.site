'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import PartnerPage from './index'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'

const ActivityPagePreview = ({
  data: serverData,
}: {
  data: PartnerPage
}) => {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(frontPageQuery),
    params,
  )

  return <PartnerPage data={data} />
}

export default ActivityPagePreview
