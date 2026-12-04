'use client'

import { useLiveQuery } from '@sanity/preview-kit'
import FrontPage from './index'
import { frontPageQuery } from '@/studio/lib/queries'

type Props = {
  data: FrontPage
}

const FrontPagePreview = ({ data: serverData }: Props) => {
  const [data] = useLiveQuery(
    serverData,
    frontPageQuery,
  )
  return <FrontPage data={data} />
}

export default FrontPagePreview