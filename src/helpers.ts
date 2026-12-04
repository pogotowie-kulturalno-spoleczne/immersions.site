import { Metadata } from 'next'
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types'
import { toPlainText } from '@portabletext/react'
import { resolveHref } from './components/Content/helpers'

export const scrollBelowFold = (e: React.MouseEvent<HTMLElement>) => {
  const element = (e.target as HTMLElement)?.closest('header')
  if (element?.nextSibling) {
    (element.nextSibling as HTMLDivElement).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
}

export const scrollIntoView = (selector: HTMLElement, block: 'start' | 'center' | 'end' | 'nearest' = 'start') => {
  if (selector) {
    selector.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block })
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

const pageUrl = (page: AllSlugablePageDocumentTypes) => resolveHref({
  _type: page?._type,
  slug: page?.slug?.current
}, true)

export const excerpt = (content: unknown, max = 160): string => {
  const text = Array.isArray(content) ? toPlainText(content).replace(/\s+/g, ' ').trim() : ''
  return text.length > max ? `${text.slice(0, max - 3).replace(/\s+\S*$/, '')}…` : text
}

// Editors rarely fill in descriptions, so fall back to the start of the page text before the site-wide one
const describe = (page: AllSlugablePageDocumentTypes, globalSeo?: GlobalSeo): string | undefined => {
  const written = ('pageDescription' in page && page.pageDescription) || page?.seo?.metaDescription
  if (written) return written
  return excerpt('content' in page ? page.content : undefined) || globalSeo?.metaDescription
}

export const generateOpenGraphMetadata = (page: AllSlugablePageDocumentTypes, globalSeo?: GlobalSeo, title?: string): OpenGraph => {
  const image = page?.seo?.openGraphImage?.asset.url ?? globalSeo?.openGraphImage?.asset.url
  return {
    url: pageUrl(page),
    type: 'website',
    siteName: globalSeo?.siteTitle ?? 'IMMERSIONS',
    locale: 'en_US',
    title: page?.seo?.metaTitle ?? title ?? globalSeo?.metaTitle ?? globalSeo?.siteTitle,
    description: describe(page, globalSeo),
    images: image ? [image] : undefined,
  }
}

const pageMetadata = (page: AllSlugablePageDocumentTypes, globalSeo: GlobalSeo | undefined, title: string): Metadata => ({
  title,
  description: describe(page, globalSeo),
  alternates: { canonical: pageUrl(page) },
  robots: generateRobots(page.seo, globalSeo as GlobalSeo),
  openGraph: generateOpenGraphMetadata(page, globalSeo, title),
})

export const generateFrontPageMetadata = (data: FrontPage): Metadata =>
  pageMetadata(data.page, data.settings?.seo, data.page?.pageTitle ?? data.settings?.seo?.siteTitle)

export const generatePageMetadata = (data: AllSlugableSubPageTypes, fallbackTitle?: string): Metadata =>
  pageMetadata(data.page, data.settings?.seo, data.page.pageTitle ?? buildPageTitle(data.page.title ?? fallbackTitle ?? '', data.settings?.seo))