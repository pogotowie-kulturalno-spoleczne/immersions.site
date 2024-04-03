'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import PartnerPage from './index'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'

export default function PartnerPagePreview ({
  data: serverData,
}: {
  data: PartnerPage
}) {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(frontPageQuery),
    params,
  )

  return <PartnerPage data={data} />
}