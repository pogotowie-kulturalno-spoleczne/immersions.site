import PreviewProvider from '@/components/PreviewProvider'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, frontPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateFrontPageMetadata, generateNotFoundMetadata } from '@/helpers'
import FrontPage from '@/components/Templates/FrontPage'
import FrontPagePreview from '@/components/Templates/FrontPage/Preview'
import { getNavigation } from '@/data/navigation'
import { notFound } from 'next/navigation'

const getData = async () => {
  return await sanityFetch<PageWithExtras<FrontPage>>({
    query: createPageQuery(frontPageQuery),
    tags: ['frontPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return generateNotFoundMetadata()
  }
  return generateFrontPageMetadata(data)
}

export default async function Home() {
  const data = await getData()
  const navigation = await getNavigation()

  if (!data || !data.page) {
    return notFound()
  }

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
