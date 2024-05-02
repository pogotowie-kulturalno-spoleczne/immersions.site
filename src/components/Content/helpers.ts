import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure/constants'

export const ionify = (string: string) => `${string ?? ''}`.replaceAll(/(ions)( |$)/gi, '<span class="font-semibold">$1</span>$2')

export const hasLinkContent = (link: Link|LinkWithTitle): boolean => {
  return link && (link?.dynamicPage || link?.listPage || link?.url) ? true : false
}

export const hasContent = (content: any) => (content && content.length) > 0 ? true : false

export const getVideoElement = () => document.querySelector('#video') as HTMLVideoElement

const getListPageFromType = (type: ListPageTypeStrings): StaticListPage | undefined => {
  return Object.values(listPages).find((page: StaticListPage) => page.type === type)
}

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
      return `${baseUrl}${listPages.partnerPage.slug}/${slug}`
    case 'activity':
      return `${baseUrl}${listPages.activityPage.slug}/${slug}`
    case 'recording':
      return `${baseUrl}${listPages.recordingPage.slug}/${slug}`
    case 'event':
      return `${baseUrl}${listPages.eventPage.slug}/${slug}`
    case 'partnerPage':
    case 'activityPage':
    case 'recordingPage':
    case 'eventPage':
      return `${baseUrl}${getListPageFromType(_type)?.slug}`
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

export const getSingletonPageUrl = (name: ListPageTypeStrings, slug?: string): string | undefined => {
  const page = getListPageFromType(name)
  if (page) {
    //console.log('hehe', slug.startsWith('?'))
    const resolvesdSlug = slug ? (slug.startsWith('?') ? slug : `/${slug}`) : null
    return getProductionUrl(`/${page?.slug}${resolvesdSlug ? `/${resolvesdSlug}` : ''}`)
  }
}

export const resolveListPageObject = (listPage: ListPageTypeStrings): StaticListPage | undefined => {
  if (listPages?.[listPage]) {
    return listPages[listPage]
  }
  //return Object.values(listPages).find((page: StaticListPage) => page.slug === listPage) // Fallback to old data -> removed due to type errors
}

export const getTitleFromLink = (link: Link|LinkWithTitle): string | undefined => {
  if ((link as LinkWithTitle)?.title) {
    return (link as LinkWithTitle)?.title // Specified title
  }
}

export const resolveListPageTitle = (link: BaseLink) => {
  if (link?.listPageObject?.title) {
    return link.listPageObject.title; // Page title for the singleton page / list page
  }
  const listPageObject = link?.listPage && resolveListPageObject(link.listPage)
  return listPageObject ? listPageObject?.title : 'Unknown list page' // Fallback to static page name or unknown list page
}

export const resolveLinkTitle = (link: Link|LinkWithTitle): string => {
  const titleOverride = getTitleFromLink(link)
  if (titleOverride) {
    return titleOverride // Specified title
  }
  switch (link?.type) {
    case 'dynamicPage':
      return link.dynamicPage?.title // Page title for the selected page
    case 'listPage':
      return resolveListPageTitle(link) // Page title for the selected list page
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
      const listPageObject = link?.listPage ? getListPageFromType(link.listPage) : undefined
      relative = listPageObject ? `/${listPageObject.slug}` : '/'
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

export const resolveNavigationItems = (menuItems: SanityNavigationItems): ResolvedSanityNavigationItems => {
  const items: ResolvedSanityNavigationItem[] = []
  if (menuItems) {
    for (const item of menuItems) {
      const target = item.targetBlank ? '_blank' : '_self'
      const title = resolveLinkTitle(item)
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