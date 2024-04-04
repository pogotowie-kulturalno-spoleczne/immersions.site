import { notFound } from 'next/navigation'
import PreviewProvider from '@/src/components/PreviewProvider'
import Page from '@/src/components/Templates/Page'
import PagePreview from '@/src/components/Templates/Page/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, pageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { buildTitle, generateDefaultMetadata, notFoundMetadata } from '@/src/helpers'
import { Metadata } from 'next'

type Props = {
  params: {
    slug: string[]
  };
};

const getData = async (path: string) => {
  return await sanityFetch<PageWithExtras<Page>>({
    query: createPageQuery(pageQuery),
    params: { path },
    tags: [`page-${path}`, 'pages'],
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!params?.slug) {
    return generateDefaultMetadata()
  }
  const data = await getData(params.slug.join('/'))
  if (!data || !data.page) {
    return notFoundMetadata()
  }
  return {
    title: buildTitle(data.page?.title ?? 'Events'),
  }
}

export default async function Subpage({ params }: Props) {
  if (!params?.slug) {
    return notFound()
  }
  const data = await getData(params.slug.join('/'))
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
