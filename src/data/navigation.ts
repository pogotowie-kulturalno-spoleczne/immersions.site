import { resolveNavigationItems } from '@/components/Content/helpers'
import { sanityFetch } from '@/studio/lib/fetch'
import { navigationQuery } from '@/studio/lib/queries'

export const getNavigation = async (): Promise<NavigationItem[]> => {
  const navigation = await sanityFetch<Navigation>({
    query: navigationQuery,
    tags: ['navigation'],
  })
  return resolveNavigationItems(navigation)
}