import { Metadata } from 'next'
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types'
import { resolveHref } from './components/Content/helpers'

export const scrollBelowFold = (e: React.MouseEvent<HTMLElement>) => {
  const element = (e.target as HTMLElement)?.closest('header')
  if (element?.nextSibling) {
    (element.nextSibling as HTMLDivElement).scrollIntoView({ behavior: 'smooth' })
  }
}

export const scrollIntoView = (selector: HTMLElement, block: 'start' | 'center' | 'end' | 'nearest' = 'start') => {
  if (selector) {
    selector.scrollIntoView({ behavior: 'smooth', block })
  }
}

const generateRobots = (pageSeo: Seo, globalSeo: GlobalSeo): Robots => {
  if (globalSeo?.indexSite === false) {
    return { index: false, follow: false }
  }
  if (pageSeo?.indexPage === false) {
    return { index: false, follow: false }
  }
  return { index: true, follow: true }
}

export const generateNotFoundMetadata = (subjectName?: string): Metadata => {
  return {
    title: buildPageTitle(`Could not find ${subjectName ?? 'page'}`)
  }
}

export const buildPageTitle = (title: string, seo?: GlobalSeo): string => {
  const prefix = seo?.siteTitle
  return prefix ? [title, prefix].join(` ${seo?.titleDelimiter ?? ''} `) : title
}

export const generateOpenGraphMetadata = (page: AllSlugablePageDocumentTypes, globalSeo?: GlobalSeo): OpenGraph => {
  return {
    url: resolveHref({
      _type: page?._type,
      slug: page?.slug?.current
    }, true),
    type: 'website',
    title: page?.seo?.metaTitle ?? globalSeo?.metaTitle ?? globalSeo?.siteTitle,
    description: page?.seo?.metaDescription ?? globalSeo?.metaDescription,
    images: [ page?.seo?.openGraphImage?.asset.url ?? globalSeo?.openGraphImage?.asset.url ],
  }
}

export const generateFrontPageMetadata = (data: FrontPage): Metadata => {
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title: data.page?.pageTitle ?? data.settings?.seo?.siteTitle,
    description: data.page.pageDescription,
    openGraph: generateOpenGraphMetadata(data.page, data.settings?.seo)
  }
}

export const generatePageMetadata = (data: AllSlugableSubPageTypes, fallbackTitle?: string) => {
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title: data.page.pageTitle ?? buildPageTitle(data.page.title ?? fallbackTitle ?? '', data.settings?.seo),
    description: data.page.pageDescription,
    openGraph: generateOpenGraphMetadata(data.page, data.settings?.seo),
  }
}