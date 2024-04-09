/** @type {import('next-sitemap').IConfig} */
const url = process.env.NEXT_PUBLIC_PRODUCTION_URL || 'https://www.immersions.site'
module.exports = {
  siteUrl: url,
  generateRobotsTxt: true, // (optional)
  exclude: ['/*'], // (optional)
  robotsTxtOptions: {
    additionalSitemaps: [
      `${url}/page-sitemap.xml`,
    ],
  },
}