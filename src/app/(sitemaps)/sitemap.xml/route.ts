import { getServerSideSitemap } from 'next-sitemap'
import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure/constants'
import { sanityFetch } from '@/studio/lib/fetch'
import { sitemapQuery } from '@/studio/lib/queries'

type SitemapItem = {
  loc: string
  priority: number
  lastmod?: string
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
}

// Get the latest change date, either from the list page object or from the list items
const getLatestChange = (pageItem: ListPageDocumentTypes, items: any): string => {
  const { _createdAt, _updatedAt } = pageItem
  const changeDates = [
      ...items.map(({ _createdAt, _updatedAt }: any) => ({ _createdAt, _updatedAt })), 
      { _createdAt, _updatedAt }
    ]
    .map(({ _createdAt, _updatedAt }) => _updatedAt ?? _createdAt)
  return changeDates.reduce((prev, current) => (prev > current ? prev : current))
}

export async function GET() {
  const data = await sanityFetch<Sitemap>({
    query: sitemapQuery,
    tags: ['sitemap'],
  })

  if (data?.globalSeo?.indexSite === false) {
    return getServerSideSitemap([])
  }

  const productionUrl = getProductionUrl()
  const pages: SitemapItem[] = [];

  // Front page
  if (data.frontPage) {
    if (data.frontPage?.seo?.indexPage !== false) {
      pages.push({
        loc: productionUrl,
        changefreq: 'monthly',
        priority: 1,
        lastmod: data.frontPage._updatedAt ?? data.frontPage._createdAt,
      })
    }
  }

  // Static pages
  Object.values(listPages).forEach(({ slug, type }: StaticListPage) => {
    const page = data[type] as ListPageDocumentTypes | undefined
    if (page && page?.seo?.indexPage !== false) {
      pages.push({
        loc: `${productionUrl}/${slug}`,
        priority: 0.7,
        changefreq: 'monthly',
        lastmod: getLatestChange(page, data[slug] ?? []),
      })
    }
  })

  // Partners
  const partnerPageSlug = listPages.partnerPage.slug
  data.partners.forEach((partner: SinglePartnerDocument) => {
    if (partner?.seo?.indexPage !== false) {
      pages.push({
        loc: `${productionUrl}/${partnerPageSlug}/${partner.slug.current}`,
        priority: 0.6,
        changefreq: 'monthly',
        lastmod: partner._updatedAt ?? partner._createdAt,
      })
    }
  })

  // Dynamic pages
  data.pages.forEach((page: PageDocument) => {
    if (page?.seo?.indexPage !== false) {
      pages.push({
        loc: `${productionUrl}/${page.slug.current}`,
        priority: 0.8,
        changefreq: 'monthly',
        lastmod: page._updatedAt ?? page._createdAt,
      })
    }
  })

  return getServerSideSitemap(pages)
}