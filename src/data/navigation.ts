import { sanityFetch } from '@/studio/lib/fetch'
import { navigationQuery } from '@/studio/lib/queries'
import { listPages } from '@/studio/structure'

export const getNavigation = async (): Promise<NavigationItem[]> => {
  const navigation = await sanityFetch<Navigation>({
    query: navigationQuery,
    tags: ['navigation'],
  })
  return resolveNavigationItems(navigation)
}

function resolveNavigationItems(navigation: Navigation): NavigationItem[] {
  const items: NavigationItem[] = []
  for (const item of navigation.menuItems) {
    const target = item.targetBlank ? '_blank' : '_self'
    switch (item.type) {
      case 'dynamicPage':
        items.push({
          title: item.title ?? item.dynamicPage?.title,
          href: `/${item.dynamicPage?.slug.current}`,
          target,
        })
        break
      case 'listPage':
        const listPageObject = listPages.find((listPage) => listPage.value === item.listPage) as StaticPage
        const pageObject = navigation[listPageObject?.type]
        items.push({
          title: item.title ?? pageObject?.title ?? listPageObject?.title,
          href: `/${item.listPage}`,
          target,
        })
        break
      case 'url':
        if (item?.url) {
          items.push({
            title: item.title,
            href: item.url,
            target,
          })
        }
        break
    }
  }
  return items
}