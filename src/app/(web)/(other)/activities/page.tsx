import PreviewProvider from '@/src/components/PreviewProvider'
import ActivityPage from '@/src/components/templates/ActivityPage'
import ActivityPagePreview from '@/src/components/templates/ActivityPage/Preview'
import { sanityFetch, token } from '@/studio/lib/fetch'
import { activityPageQuery } from '@/studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { buildTitle, generateDefaultMetadata, notFoundMetadata } from '@/src/helpers'
import { Metadata } from 'next'

const getData = async () => {
  return await sanityFetch<ActivityPage>({
    query: activityPageQuery,
    tags: ['activityPage'],
  })
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getData()
  if (!data || !data.page) {
    return notFoundMetadata()
  }
  return {
    title: buildTitle(data.page?.title ?? 'Activities'),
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
        <ActivityPagePreview data={data} />
      </PreviewProvider>
    )
  }
  return <ActivityPage data={data} />
}
