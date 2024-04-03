import { notFound } from 'next/navigation'
import PreviewProvider from '@/components/PreviewProvider'
import Page from '@/components/templates/Page'
import PagePreview from '@/components/templates/Page/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { createPageQuery, pageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'

type Props = {
  params: {
    slug: string[]
  };
};

export default async function Subpage({ params }: Props) {
  if (!params?.slug) {
    return notFound()
  }

  const path = params.slug.join('/')

  const data = await sanityFetch<PageWithExtras<Page>>({
    query: createPageQuery(pageQuery),
    params: { path },
    tags: ['page'],
  })

  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = draftMode().isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <PagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <Page data={data} />
}
