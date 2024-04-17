'use client'

import { useLiveQuery } from 'next-sanity/preview'
import FrontPage from './index'
import { frontPageQuery } from '@/studio/lib/queries'

type Props = {
  data: FrontPage
  shouldAutoPlay: boolean
}

const FrontPagePreview = ({ data: serverData, shouldAutoPlay }: Props) => {
  const [data] = useLiveQuery(
    serverData,
    frontPageQuery,
  )
  return <FrontPage shouldAutoPlay={shouldAutoPlay} data={data} />
}

export default FrontPagePreview