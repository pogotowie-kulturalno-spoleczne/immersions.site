import PreviewProvider from '@/components/PreviewProvider'
import PartnerPageComponent from '@/components/templates/PartnerPage'
import PartnerpagePreview from '@/components/templates/PartnerPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { partnerPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { buildTitle, notFoundMetadata } from '@/helpers'
import { Metadata } from 'next'

const getData = async () => {
  return await sanityFetch<PartnerPage>({
    query: partnerPageQuery,
    tags: ['partnerPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return notFoundMetadata()
  }
  return {
    title: buildTitle(data.page?.title ?? 'Partners'),
  }
}

export default async function Page() {
  const data = await getData()

  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <PartnerpagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <PartnerPageComponent data={data} />
}
