import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure'

export const ionify = (string: string) => `${string ?? ''}`.replaceAll(/(ions)( |$)/gi, '<strong>$1</strong>$2')

export const resolveLinkHref = (link: Link|LinkWithTitle): any => {
  const productionUrl = getProductionUrl()
  let relative: string = ''
  switch (link?.type) {
    case 'dynamicPage':
      relative = `/${link.dynamicPage?.slug.current}`
      return {
        relative,
        absolute: `${productionUrl}${relative}`
      }
    case 'listPage':
      relative = `/${link.listPage}`
      return {
        relative,
        absolute: `${productionUrl}${relative}`
      }
    case 'url':
      if (link?.url) {
        if (link.url.startsWith('http')) {
          return {
            relative: link.url,
            absolute: link.url
          }
        } else {
          relative = `/${link.url}`
          return {
            relative,
            absolute: `${productionUrl}${relative}`
          }
        }
      }
  }
  return ''
}

export const resolveNavigationItems = (navigation: SanityNavigation): SanityNavigationItem[] => {
  const items: SanityNavigationItem[] = []
  for (const item of navigation.menuItems) {
    const target = item.targetBlank ? '_blank' : '_self'
    switch (item.type) {
      case 'dynamicPage':
        const { relative: dynamicPageRelative, absolute: dynamicPageAbsolute } = resolveLinkHref(item)
        items.push({
          title: item.title ?? item.dynamicPage?.title,
          href: dynamicPageAbsolute,
          relativeUrl: dynamicPageRelative,
          target,
        })
        break
      case 'listPage':
        const listPageObject = listPages.find((listPage) => listPage.value === item.listPage) as StaticPage
        const pageObject = navigation[listPageObject?.type]
        const { relative: listPageRelative, absolute: listPageAbsolute } = resolveLinkHref(item)
        items.push({
          title: item.title ?? pageObject?.title ?? listPageObject?.title,
          href: listPageAbsolute,
          relativeUrl: listPageRelative,
          target,
        })
        break
      case 'url':
        if (item?.url) {
          const { relative: relativeUrl, absolute: absoluteUrl } = resolveLinkHref(item)
          items.push({
            title: item.title,
            href: absoluteUrl,
            relativeUrl,
            target,
          })
        }
        break
    }
  }
  return items
}