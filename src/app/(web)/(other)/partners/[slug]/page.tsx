import { notFound } from 'next/navigation'
import PreviewProvider from '@/components/PreviewProvider'
import SinglePartnerPage from '@/components/Templates/PartnerPage/Single'
import SinglePartnerPagePreview from '@/components/Templates/PartnerPage/Single/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, singlePartnerQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { Metadata } from 'next'
import { generatePageMetadata, generateNotFoundMetadata } from '@/helpers'
import { groq } from 'next-sanity'
import { client } from '@/studio/lib/client'

export async function generateStaticParams() {
  const slugs = await client.fetch<string[]>(groq`*[_type == 'partner' && defined(slug.current)].slug.current`)
  return slugs.map((slug) => ({ slug }))
}

type Props = {
  params: Promise<{
    slug: string
  }>
}

const getData = async (slug: string) => {
  return await sanityFetch<SinglePartnerPage>({
    query: createPageQuery(singlePartnerQuery),
    params: { slug: slug },
    tags: [`partnerPage-${slug}`, 'partnerPages'],
  })
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!params?.slug) {
    return generateNotFoundMetadata('partner')
  }
  const data = await getData(params.slug)
  if (!data || !data.page) {
    return generateNotFoundMetadata('partner')
  }
  return generatePageMetadata(data, 'Partner')
}

export default async function Page(props: Props) {
  const params = await props.params;
  if (!params?.slug) {
    return notFound()
  }
  const data = await getData(params?.slug)
  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = (await draftMode()).isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <SinglePartnerPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <SinglePartnerPage data={data} />
}
