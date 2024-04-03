'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import FrontPage from './index'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'

const FrontPagePreview = ({
  data: serverData,
}: {
  data: PageWithExtras<FrontPage>
}) => {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(frontPageQuery),
    params,
  )

  return <FrontPage data={data} />
}

export default FrontPagePreview
