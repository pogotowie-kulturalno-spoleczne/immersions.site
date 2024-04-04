import PreviewProvider from '@/src/components/PreviewProvider'
import FrontPage from '@/src/components/Templates/FrontPage'
import FrontPagePreview from '@/src/components/Templates/FrontPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, frontPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateDefaultMetadata } from '@/src/helpers'

export const generateMetadata = (): Metadata => generateDefaultMetadata()

export default async function Home() {
  const data = await sanityFetch<PageWithExtras<FrontPage>>({
    query: createPageQuery(frontPageQuery),
    tags: ['frontPage'],
  })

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
