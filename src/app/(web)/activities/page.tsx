import PreviewProvider from '@/components/PreviewProvider'
import ActivityPage from '@/components/templates/ActivityPage'
import ActivityPagePreview from '@/components/templates/ActivityPage/Preview'
import { sanityFetch, token } from '@/../studio/lib/fetch'
import { activityPageQuery } from '@/../studio/lib/queries'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

export default async function Page() {
  const data = await sanityFetch<ActivityPage>({
    query: activityPageQuery,
    tags: ['activityPage'],
  })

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
