import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure/constants'

export const ionify = (string: string) => `${string ?? ''}`.replaceAll(/(ions)( |$)/gi, '<span class="font-semibold">$1</span>$2')

export const hasLinkContent = (link: Link|LinkWithTitle): boolean => {
  return link && (link?.dynamicPage || link?.listPage || link?.url) ? true : false
}

export const hasContent = (content: any) => (content && content.length) > 0 ? true : false

type HrefProps = {
  _type: string
  slug?: string | null | undefined
}

export const resolveHref = ({ _type, slug }: HrefProps, absoluteUrl: boolean = false): string|undefined => {
  const baseUrl = `${absoluteUrl ? getProductionUrl() : ''}/`
  switch (_type) {
    case 'frontPage':
      return `${baseUrl}`
    case 'page':
      return `${baseUrl}${slug}`
    case 'partner':
      return `${baseUrl}${listPages.find((page) => page.type === 'partnerPage')?.value}/${slug}`
    case 'activity':
      return `${baseUrl}${listPages.find((page) => page.type === 'activityPage')?.value}/${slug}`
    case 'recording':
      return `${baseUrl}${listPages.find((page) => page.type === 'recordingPage')?.value}/${slug}`
    case 'event':
      return `${baseUrl}${listPages.find((page) => page.type === 'eventPage')?.value}/${slug}`
    case 'partnerPage':
    case 'activityPage':
    case 'recordingPage':
    case 'eventPage':
      return `${baseUrl}${listPages.find((page) => page.type === _type)?.value}`
  }
}

export const decodeSanityAsset = (assetObject: ImageAsset): any|undefined => {
  const id = assetObject?._id || assetObject?._ref
  const url = assetObject?.url
  const pattern = /^image-([a-f\d]+)-(\d+x\d+)-(\w+)$/
  const match = pattern.exec(id)
  if (match) {
    const [assetId, id, dimensions, format] = match;
    const [width, height] = dimensions.split("x").map(v => parseInt(v, 10))
    return {
      assetId,
      width,
      height,
      format,
      url
    }
  }
}

export const getSingletonPageUrl = (name: string, slug?: string): string | undefined => {
  const page = listPages.find((page) => page.type === name)
  if (page) {
    return getProductionUrl(`/${page?.value}${slug ? `/${slug}` : ''}`)
  }
}

export const resolveLinkTitle = (link: Link|LinkWithTitle, navigation?: SanityNavigation): string => {
  if ((link as LinkWithTitle)?.title) {
    return (link as LinkWithTitle)?.title // Specified title
  }
  switch (link?.type) {
    case 'dynamicPage':
      return link.dynamicPage?.title // Page title
    case 'listPage':
      const listPageObject = listPages.find((listPage) => listPage.value === link.listPage) as StaticPage
      const pageObject = navigation && navigation[listPageObject?.type]
      return pageObject?.title ?? listPageObject?.title // Page title with fallback to static page name
  }
  return '' // Title missing
}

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
  if (navigation?.menuItems) {
    for (const item of navigation.menuItems) {
      const target = item.targetBlank ? '_blank' : '_self'
      const title = resolveLinkTitle(item, navigation)
      switch (item.type) {
        case 'dynamicPage':
          const { relative: dynamicPageRelative, absolute: dynamicPageAbsolute } = resolveLinkHref(item)
          items.push({
            title,
            href: dynamicPageAbsolute,
            relativeUrl: dynamicPageRelative,
            target,
          })
          break
        case 'listPage':
          const { relative: listPageRelative, absolute: listPageAbsolute } = resolveLinkHref(item)
          items.push({
            title,
            href: listPageAbsolute,
            relativeUrl: listPageRelative,
            target,
          })
          break
        case 'url':
          if (item?.url) {
            const { relative: relativeUrl, absolute: absoluteUrl } = resolveLinkHref(item)
            items.push({
              title,
              href: absoluteUrl,
              relativeUrl,
              target,
            })
          }
          break
      }
    }
  }
  return items
}