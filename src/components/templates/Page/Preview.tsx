'use client'

import { useLiveQuery } from 'next-sanity/preview'
import { useParams } from 'next/navigation'
import Page from './index'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'

const PagePreview = ({
  data: serverData,
}: {
  data: PageWithExtras<Page>
}) => {
  const params = useParams()
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(frontPageQuery),
    params,
  )

  return <Page data={data} />
}

export default PagePreview
