import PreviewProvider from '@/components/PreviewProvider'
import PartnerPageComponent from '@/components/templates/PartnerPage'
import PartnerpagePreview from '@/components/templates/PartnerPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { partnerPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { buildTitle } from '@/helpers'
import { Metadata } from 'next'

export const metadata: Metadata = { title: '' }

export default async function Page() {
  const data = await sanityFetch<PartnerPage>({
    query: partnerPageQuery,
    tags: ['partnerPage'],
  })

  if (!data || !data.page) {
    return notFound()
  }

  metadata.title = buildTitle(data.page?.title ?? 'Partners')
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
