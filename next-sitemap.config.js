/** @type {import('next-sitemap').IConfig} */
const url = process.env.SITE_URL || 'https://example.com'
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