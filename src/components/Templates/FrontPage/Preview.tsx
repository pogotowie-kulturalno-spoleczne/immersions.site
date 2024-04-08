'use client'

import { useLiveQuery } from 'next-sanity/preview'
import FrontPage from './index'
import { frontPageQuery } from '@/studio/lib/queries'

const FrontPagePreview = ({
  data: serverData,
}: {
  data: FrontPage
}) => {
  const [data] = useLiveQuery(
    serverData,
    frontPageQuery,
  )
  return <FrontPage data={data} />
}

export default FrontPagePreview