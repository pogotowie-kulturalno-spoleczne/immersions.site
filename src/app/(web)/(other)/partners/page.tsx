import PreviewProvider from '@/src/components/PreviewProvider'
import PartnerPageComponent from '@/src/components/Templates/PartnerPage'
import PartnerpagePreview from '@/src/components/Templates/PartnerPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { partnerPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { buildTitle, notFoundMetadata } from '@/src/helpers'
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
