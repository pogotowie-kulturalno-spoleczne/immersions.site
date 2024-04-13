import { resolveNavigationItems } from '@/components/Content/helpers'
import { sanityFetch } from '@/studio/lib/fetch'
import { layoutDataQuery, navigationQuery } from '@/studio/lib/queries'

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

/*
export const getNavigation = async (): Promise<SanityNavigationItem[]> => {
  const navigation = await sanityFetch<SanityNavigation>({
    query: navigationQuery,
    tags: ['navigation'],
  })
  return resolveNavigationItems(navigation)
}
*/
