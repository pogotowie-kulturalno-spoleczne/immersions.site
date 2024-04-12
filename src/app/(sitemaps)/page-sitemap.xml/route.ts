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
        changefreq: 'yearly',
        priority: 1,
        lastmod: data.frontPage._updatedAt ?? data.frontPage._createdAt,
      })
    }
  }

  // Static pages
  listPages.forEach(({ value, type }: StaticPage) => {
    const page = data[type] as SingletonDocument | undefined
    if (page && page?.seo?.indexPage !== false) {
      pages.push({
        loc: `${productionUrl}/${value}`,
        priority: 0.7,
        changefreq: 'monthly',
        lastmod: page._updatedAt ?? page._createdAt,
      });
    }
  });

  // Partners
  const partnerStaticPage = listPages.find(({ type }) => type === 'partnerPage');
  const partnerPrefix = partnerStaticPage ? partnerStaticPage.value : 'partners';
  data.partners.forEach((partner: SinglePartnerDocument) => {
    if (partner?.seo?.indexPage !== false) {
      pages.push({
        loc: `${productionUrl}/${partnerPrefix}/${partner.slug.current}`,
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