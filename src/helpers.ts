//import { defaultDescription, defaultTitle, titleDelimiter } from '@/constants'
import { defaultTitle, titleDelimiter } from '@/constants'
import { Metadata } from 'next'
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types'
import { resolveHref } from './components/Content/helpers'

export const buildTitle = (title: string): string => {
  if (title) {
    return `${title} ${titleDelimiter} ${defaultTitle}`
  }
  return defaultTitle
}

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
    title: buildTitle(`Could not find ${subjectName ?? 'page'}`)
  }
}

export const generateOpenGraphMetadata = (page: AllSlugablePageDocumentTypes, globalSeo?: GlobalSeo, title?: string): OpenGraph => {
  return {
    url: resolveHref({
      _type: page?._type,
      slug: page?.slug?.current
    }, true),
    type: 'website',
    title: page?.seo?.metaTitle ?? title ?? globalSeo?.metaTitle,
    description: page?.seo?.metaDescription ?? globalSeo?.metaDescription,
    images: [ page?.seo?.openGraphImage?.asset.url ?? globalSeo?.openGraphImage?.asset.url ],
  }
}

export const generateFrontPageMetadata = (data: FrontPage): Metadata => {
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title: data.page.pageTitle,
    description: data.page.pageDescription,
    openGraph: generateOpenGraphMetadata(data.page, data.settings?.seo, defaultTitle)
  }
}

export const generatePageMetadata = (data: AllSlugablePageTypes, fallbackTitle?: string) => {
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title: data.page.pageTitle ?? buildTitle(data.page.title ?? fallbackTitle ?? ''),
    description: data.page.pageDescription,
    openGraph: generateOpenGraphMetadata(data.page, data.settings?.seo),
  }
}