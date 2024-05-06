import { getProductionUrl } from '@/studio/lib/helpers'
import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/video/background.mp4',
        '/video/background.webm',
      ],
    },
    host: getProductionUrl(),
    sitemap: `${getProductionUrl()}/sitemap.xml`,
  }
}

