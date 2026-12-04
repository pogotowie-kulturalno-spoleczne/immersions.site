import PreviewProvider from '@/components/PreviewProvider'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { frontPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { generateFrontPageMetadata, generateNotFoundMetadata } from '@/helpers'
import FrontPage from '@/components/Templates/FrontPage'
import FrontPagePreview from '@/components/Templates/FrontPage/Preview'
import { notFound } from 'next/navigation'
import { getProductionUrl } from '@/studio/lib/helpers'
import { getSocialMediaItems } from '@/data/SocialMediaItems'

const getData = async () => {
  return await sanityFetch<FrontPage>({
    query: frontPageQuery,
    tags: ['frontPage'],
    revalidate: 3600, // "upcoming event" depends on the current date
  })
}

// Organization + WebSite structured data for search engines and AI answer engines
const jsonLd = (data: FrontPage) => {
  const url = getProductionUrl()
  const name = data.settings?.seo?.siteTitle || 'IMMERSIONS'
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${url}/#organization`,
        name,
        url,
        logo: `${url}/icon.svg`,
        description: data.page.seo?.metaDescription ?? data.settings?.seo?.metaDescription,
        sameAs: getSocialMediaItems(data.page.socialMediaLinks).map((item) => item.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url,
        name,
        inLanguage: 'en',
        publisher: { '@id': `${url}/#organization` },
      },
    ],
  }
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
  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = (await draftMode()).isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <FrontPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(data)).replace(/</g, '\\u003c') }} />
      <FrontPage data={data} />
    </>
  )
}
