import PreviewProvider from '@/components/PreviewProvider'
import FrontPage from '@/components/templates/FrontPage'
import FrontPagePreview from '@/components/templates/FrontPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { Metadata } from 'next'
import { defaultDescription, defaultTitle, titleDelimiter } from '@/constants'

export const metadata: Metadata = { title: '' }

export default async function Home() {
  const data = await sanityFetch<PageWithExtras<FrontPage>>({
    query: createPageQuery(frontPageQuery),
    tags: ['frontPage'],
  })

  metadata.title = `${defaultTitle} ${titleDelimiter} ${defaultDescription}`
  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <FrontPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <FrontPage data={data} />
}
