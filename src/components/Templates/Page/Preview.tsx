'use client'

import { useLiveQuery } from '@sanity/preview-kit'
import { useParams } from 'next/navigation'
import Page from './index'
import { createPageQuery, frontPageQuery, pageQuery } from '@/studio/lib/queries'

const PagePreview = ({
  data: serverData,
}: {
  data: DynamicPage
}) => {
  const params = useParams()
  const slugArray = params.slug as string[]
  const [data] = useLiveQuery(
    serverData,
    createPageQuery(pageQuery),
    { path: slugArray.join('/') }
  )
  return <Page data={data} />
}

export default PagePreview
