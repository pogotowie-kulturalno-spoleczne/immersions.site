'use client'

import { useLiveQuery } from '@sanity/preview-kit'
import { useParams } from 'next/navigation'
import PartnerPage from './index'
import { partnerPageQuery } from '@/studio/lib/queries'

export default function PartnerPagePreview ({
  data: serverData,
}: {
  data: PartnerPage
}) {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    partnerPageQuery,
    params,
  )

  return <PartnerPage data={data} />
}