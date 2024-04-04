import PreviewProvider from '@/components/PreviewProvider'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, frontPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateDefaultMetadata } from '@/helpers'
import FrontPage from '@/components/Templates/FrontPage'
import FrontPagePreview from '@/components/Templates/FrontPage/Preview'
import { getNavigation } from '@/data/navigation'

export const generateMetadata = (): Metadata => generateDefaultMetadata()

export default async function Home() {
  const data = await sanityFetch<PageWithExtras<FrontPage>>({
    query: createPageQuery(frontPageQuery),
    tags: ['frontPage'],
  })
  const navigation = await getNavigation()

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <FrontPagePreview data={data} navigation={navigation} />
      </PreviewProvider>
    )
  }
  return <FrontPage data={data} navigation={navigation} />
}
