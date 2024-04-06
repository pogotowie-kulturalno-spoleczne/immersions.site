import { resolveNavigationItems } from '@/components/Content/helpers'
import { sanityFetch } from '@/studio/lib/fetch'
import { navigationQuery } from '@/studio/lib/queries'

export const getNavigation = async (): Promise<SanityNavigationItem[]> => {
  const navigation = await sanityFetch<SanityNavigation>({
    query: navigationQuery,
    tags: ['navigation'],
  })
  return resolveNavigationItems(navigation)
}