import { resolveNavigationItems } from '@/components/Content/helpers'
import { sanityFetch } from '@/studio/lib/fetch'
import { layoutDataQuery } from '@/studio/lib/queries'

export const getLayoutData = async (): Promise<ResolvedLayoutData> => {
  const data = await sanityFetch<LayoutData>({
    query: layoutDataQuery,
    tags: ['navigation', 'footer'],
  })
  return {
    navigation: resolveNavigationItems(data?.navigation),
    footer: data?.footer,
  }
}