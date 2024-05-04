import { getProductionUrl } from '@/studio/lib/helpers'
import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    host: getProductionUrl(),
    sitemap: `${getProductionUrl()}/sitemap.xml`,
  }
}

