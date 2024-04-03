import PreviewProvider from '@/components/PreviewProvider'
import FrontPage from '@/components/templates/FrontPage'
import FrontPagePreview from '@/components/templates/FrontPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { createPageQuery, frontPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateDefaultMetadata } from '@/helpers'

export const generateMetadata = (): Metadata => generateDefaultMetadata()

export default async function Home() {
  const data = await sanityFetch<PageWithExtras<FrontPage>>({
    query: createPageQuery(frontPageQuery),
    tags: ['frontPage'],
  })

  return <h1>hehe</h1>

  /*const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <FrontPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <FrontPage data={data} />*/
}
