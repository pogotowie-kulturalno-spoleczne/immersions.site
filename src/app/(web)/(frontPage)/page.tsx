import PreviewProvider from '@/components/PreviewProvider'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { frontPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateFrontPageMetadata, generateNotFoundMetadata } from '@/helpers'
import FrontPage from '@/components/Templates/FrontPage'
import FrontPagePreview from '@/components/Templates/FrontPage/Preview'
import { notFound } from 'next/navigation'
import { cookies } from 'next/headers'

const getData = async () => {
  return await sanityFetch<FrontPage>({
    query: frontPageQuery,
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
  const cookieStore = cookies()
  const autoPlayValue = cookieStore.get('shouldAutoPlay')
  const autoPlay = autoPlayValue?.value !== 'false'

  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <FrontPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <FrontPage shouldAutoPlay={autoPlay} data={data} />
}
