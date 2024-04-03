import { notFound } from 'next/navigation'
import PreviewProvider from '@/components/PreviewProvider'
import SinglePartnerPage from '@/components/templates/PartnerPage/Single'
import SinglePartnerPagePreview from '@/components/templates/PartnerPage/Single/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { createPageQuery, singlePartnerQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { Metadata } from 'next'
import { buildTitle } from '@/helpers'

type Props = {
  params: {
    slug: string
  };
};

export const metadata: Metadata = { title: '' }

export default async function Page({ params }: Props) {
  if (!params?.slug) {
    return notFound()
  }

  const data = await sanityFetch<SinglePartnerPage>({
    query: createPageQuery(singlePartnerQuery),
    params: { slug: params.slug },
    tags: [`partnerPage-${params.slug}`],
  })

  
  metadata.title = buildTitle(data.page.title)

  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <SinglePartnerPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <SinglePartnerPage data={data} />
}
