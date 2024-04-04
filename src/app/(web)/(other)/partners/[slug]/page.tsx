import { notFound } from 'next/navigation'
import PreviewProvider from '@/src/components/PreviewProvider'
import SinglePartnerPage from '@/src/components/Templates/PartnerPage/Single'
import SinglePartnerPagePreview from '@/src/components/Templates/PartnerPage/Single/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, singlePartnerQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { Metadata } from 'next'
import { buildTitle, notFoundMetadata } from '@/src/helpers'

type Props = {
  params: {
    slug: string
  };
};

const getData = async (slug: string) => {
  return await sanityFetch<SinglePartnerPage>({
    query: createPageQuery(singlePartnerQuery),
    params: { slug: slug },
    tags: [`partnerPage-${slug}`, 'partnerPages'],
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!params?.slug) {
    return notFoundMetadata('partner')
  }
  const data = await getData(params.slug)
  if (!data || !data.page) {
    return notFoundMetadata('partner')
  }
  return {
    title: buildTitle(data.page?.title ?? 'Partner'),
  }
}

export default async function Page({ params }: Props) {
  if (!params?.slug) {
    return notFound()
  }
  const data = await getData(params?.slug)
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
