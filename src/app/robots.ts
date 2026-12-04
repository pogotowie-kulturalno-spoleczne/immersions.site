import { getProductionUrl } from '@/studio/lib/helpers'
import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio', '/api/', '/video/'],
    },
    sitemap: `${getProductionUrl()}/sitemap.xml`,
  }
}
