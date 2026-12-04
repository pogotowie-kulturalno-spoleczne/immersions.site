import { notFound } from 'next/navigation'
import PreviewProvider from '@/components/PreviewProvider'
import Page from '@/components/Templates/Page'
import PagePreview from '@/components/Templates/Page/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { createPageQuery, pageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { generatePageMetadata, generateNotFoundMetadata } from '@/helpers'
import { Metadata } from 'next'
import { groq } from 'next-sanity'
import { client } from '@/studio/lib/client'

// Prerender known pages at build; new ones render on first request and are then cached
export async function generateStaticParams() {
  const paths = await client.fetch<string[]>(groq`*[_type == 'page' && defined(slug.current)].slug.current`)
  return paths.map((path) => ({ slug: path.split('/') }))
}

type Props = {
  params: Promise<{
    slug: string[]
  }>
}

const getData = async (path: string) => {
  return await sanityFetch<DynamicPage>({
    query: createPageQuery(pageQuery),
    params: { path },
    tags: [`page-${path}`, 'pages'],
  })
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  if (!params?.slug) {
    return generateNotFoundMetadata()
  }
  const data = await getData(params.slug.join('/'))
  if (!data || !data.page) {
    return generateNotFoundMetadata()
  }
  return generatePageMetadata(data)
}

export default async function Subpage(props: Props) {
  const params = await props.params;
  if (!params?.slug) {
    return notFound()
  }
  const data = await getData(params.slug.join('/'))
  if (!data || !data.page) {
    return notFound()
  }

  const isDraftMode = (await draftMode()).isEnabled

  if (isDraftMode && token) {
    return (
      <PreviewProvider token={token}>
        <PagePreview data={data} />
      </PreviewProvider>
    )
  }

  return <Page data={data} />
}
