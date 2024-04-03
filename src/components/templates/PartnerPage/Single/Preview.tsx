'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import SinglePartnerPageComponent from './index'
import { createPageQuery, singlePartnerQuery } from '@/../studio/lib/queries'

export default function SinglePartnerPagePreview ({
  data: serverData,
}: {
  data: SinglePartnerPage
}) {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(singlePartnerQuery),
    params,
  )

  return <SinglePartnerPageComponent data={data} />
}
