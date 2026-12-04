import { groq } from 'next-sanity'
import { sanityFetch } from '@/studio/lib/fetch'
import { getProductionUrl } from '@/studio/lib/helpers'
import { listPages } from '@/studio/structure/constants'
import { excerpt } from '@/helpers'

export const dynamic = 'force-static'
export const revalidate = 3600 // lists upcoming events

// https://llmstxt.org: a plain-text map of the site for AI answer engines
const llmsQuery = groq`{
  'site': *[_type == 'settings'][0] { siteTitle, indexSite, 'description': seo.metaDescription },
  'front': *[_type == 'frontPage'][0] { 'description': seo.metaDescription },
  'listPages': *[_type in ['eventPage', 'activityPage', 'partnerPage', 'recordingPage'] && seo.indexPage != false] { _type, content },
  'pages': *[_type == 'page' && seo.indexPage != false] | order(title asc) { title, 'slug': slug.current, content },
  'partners': *[_type == 'partner' && seo.indexPage != false] | order(title asc) { title, 'slug': slug.current, content },
  'events': *[_type == 'event' && dateTime(date + 'T23:59:59Z') >= dateTime(now())] | order(date asc) { title, date },
}`

type Item = { title: string, slug: string, content?: unknown }
type LlmsData = {
  site?: { siteTitle?: string, indexSite?: boolean, description?: string }
  front?: { description?: string }
  listPages: { _type: ListPageTypeStrings, content?: unknown }[]
  pages: Item[]
  partners: Item[]
  events: { title: string, date?: string }[]
}

const line = (title: string, url: string, content?: unknown) => {
  const summary = excerpt(content, 200)
  return `- [${title}](${url})${summary ? `: ${summary}` : ''}`
}

export async function GET() {
  const data = await sanityFetch<LlmsData>({ query: llmsQuery, tags: ['sitemap'], revalidate: 3600 })
  if (data.site?.indexSite === false) {
    return new Response('Not found', { status: 404 })
  }
  const url = getProductionUrl()
  const sections = [
    `# ${data.site?.siteTitle ?? 'IMMERSIONS'}`,
    `> ${data.front?.description ?? data.site?.description ?? ''}`,
    ['## Sections', ...data.listPages.map(({ _type, content }) => {
      const page = Object.values(listPages).find((p) => p.type === _type)
      return page ? line(page.title, `${url}/${page.slug}`, content) : ''
    }).filter(Boolean)].join('\n'),
    data.events.length > 0 && ['## Upcoming events', ...data.events.map((e) => `- ${e.date ?? 'TBA'}: ${e.title}`)].join('\n'),
    ['## Partners', ...data.partners.map((p) => line(p.title, `${url}/${listPages.partnerPage.slug}/${p.slug}`, p.content))].join('\n'),
    ['## Pages', ...data.pages.map((p) => line(p.title, `${url}/${p.slug}`, p.content))].join('\n'),
  ]
  return new Response(sections.filter(Boolean).join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
