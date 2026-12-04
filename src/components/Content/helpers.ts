import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure/constants'

export const ionify = (string: string) => `${string ?? ''}`.replaceAll(/(ions)( |$)/gi, '<span class="font-semibold">$1</span>$2')

// Editors paste full https://www.immersions.site/... URLs; render them root-relative
const ownOrigin = /^https?:\/\/(www\.)?immersions\.site(?=\/|\?|#|$)/i
export const toSitePath = (url: string): string => url.replace(ownOrigin, '') || '/'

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
    return `/${page?.slug}${slug ? `/${slug}` : ''}`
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

// Internal links are root-relative so the site works on any domain (preview deploys, localhost)
export const resolveLinkHref = (link: Link|LinkWithTitle): string => {
  switch (link?.type) {
    case 'dynamicPage':
      return `/${link.dynamicPage?.slug.current}`
    case 'listPage':
      const listPageObject = link?.listPage ? getListPageFromType(link.listPage) : undefined
      return listPageObject ? `/${listPageObject.slug}` : '/'
    case 'url':
      if (link?.url) {
        return link.url.startsWith('http') ? toSitePath(link.url) : `/${link.url.replace(/^\/+/, '')}`
      }
  }
  return ''
}

export const resolveNavigationItems = (menuItems: SanityNavigationItems): ResolvedSanityNavigationItems => {
  const items: ResolvedSanityNavigationItem[] = []
  if (menuItems) {
    for (const item of menuItems) {
      if (item.type === 'dynamicPage' || item.type === 'listPage' || (item.type === 'url' && item?.url)) {
        items.push({
          title: resolveLinkTitle(item),
          href: resolveLinkHref(item),
          target: item.targetBlank ? '_blank' : '_self',
        })
      }
    }
  }
  return items
}

// CMS embeds (mostly YouTube) arrive without a title or lazy loading
export const prepareEmbedHtml = (html: string) => html
  .replace(/<iframe(?![^>]*\stitle=)/gi, '<iframe title="Embedded video"')
  .replace(/<iframe(?![^>]*\sloading=)/gi, '<iframe loading="lazy"')