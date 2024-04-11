import { defaultDescription, defaultTitle, titleDelimiter } from '@/constants'
import { Metadata } from 'next'
import { OpenGraph } from 'next/dist/lib/metadata/types/opengraph-types'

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

export const generateFrontPageMetadata = (data: FrontPage): Metadata => {
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title: `${defaultTitle} ${titleDelimiter} ${defaultDescription}`,
    description: defaultDescription,
    openGraph: generateOpenGraphMetadata(data.page.seo, data.settings?.seo, defaultTitle)
  }
}

export const generateNotFoundMetadata = (subjectName?: string): Metadata => {
  return {
    title: buildTitle(`Could not find ${subjectName ?? 'page'}`)
  }
}

export const generateOpenGraphMetadata = (seo: Seo, globalSeo?: GlobalSeo, title?: string): OpenGraph => {
  return {
    title: seo?.metaTitle ?? title ?? globalSeo?.metaTitle,
    description: seo?.metaDescription ?? globalSeo?.metaDescription,
    images: [ seo?.openGraphImage?.asset.url ?? globalSeo?.openGraphImage?.asset.url ],
  }
}

export const generatePageMetadata = (data: AllPageTypes, fallbackTitle?: string) => {
  const title = buildTitle(data.page.title ?? fallbackTitle ?? '')  
  return {
    robots: generateRobots(data.page.seo, data.settings?.seo),
    title,
    description: '',
    openGraph: generateOpenGraphMetadata(data.page.seo, data.settings?.seo),
  }
}