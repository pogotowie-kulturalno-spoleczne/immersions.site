import { frontPage, globalData, eventPageItem, recordingPageItem, singlePartnerPageItem, partnerPageItem, activityPageItem, eventItem, activityItem, recordingItem, partnerItem, page, navigationItems, mailchimpConfig, footerItems, socialMediaLinks, settingsQuery, globalSeoFields, globalSeoBaseFields } from './fragments'
import { groq } from 'next-sanity'

const frontPageBaseQuery = groq`*[_type == 'frontPage'][0]`

export const frontPageQuery = groq`
{
  'page': ${frontPageBaseQuery} { ${frontPage} },
  'upcomingEvent': *[_type == 'event' && dateTime(date + 'T23:59:59Z') >= dateTime(now())][0] { ${eventItem} },
  ${globalData}
}
`

export const pageQuery = groq`*[_type == 'page' && slug.current == $path][0] {
  ${page}
}`

const partnerPageBaseQuery = groq`*[_type == 'partnerPage'][0]`
const eventPageBaseQuery = groq`*[_type == 'eventPage'][0]`
const activityPageBaseQuery = groq`*[_type == 'activityPage'][0]`
const recordingPageBaseQuery = groq`*[_type == 'recordingPage'][0]`

const futureEventsQuery = groq`*[_type == 'event' && dateTime(date + 'T23:59:59Z') >= dateTime(now())] | order(date asc) { ${eventItem} }`
const pastEventsQuery = groq`*[_type == 'event' && dateTime(date + 'T23:59:59Z') < dateTime(now())] | order(date desc) { ${eventItem} }`

export const mailchimpConfigQuery = groq`${settingsQuery} {
  ${mailchimpConfig}
}`

export const sitemapQuery = groq `{
  'pages': *[_type == 'page'] { ${page} },
  'partners': *[_type == 'partner'] { ${singlePartnerPageItem} },
  'activityPage': ${activityPageBaseQuery} { ${activityPageItem} },
  'eventPage': ${eventPageBaseQuery} { ${eventPageItem} },
  'partnerPage': ${partnerPageBaseQuery} { ${partnerPageItem} },
  'recordingPage': ${recordingPageBaseQuery} { ${recordingPageItem} },
  'frontPage': ${frontPageBaseQuery} { ${frontPage} },
  'globalSeo': ${settingsQuery} { ${globalSeoBaseFields} }
}`

export const layoutDataQuery = groq `${settingsQuery} {
  'footer': { ${footerItems} },
  'navigation': {
    'menuItems': ${navigationItems}
    'activityPage': ${activityPageBaseQuery} { title },
    'eventPage': ${eventPageBaseQuery} { title },
    'partnerPage': ${partnerPageBaseQuery} { title },
    'recordingPage': ${recordingPageBaseQuery} { title },
  }
}`

export const navigationQuery = groq `${settingsQuery} {
  'menuItems': ${navigationItems}
  'activityPage': ${activityPageBaseQuery} { title },
  'eventPage': ${eventPageBaseQuery} { title },
  'partnerPage': ${partnerPageBaseQuery} { title },
  'recordingPage': ${recordingPageBaseQuery} { title },
}`

export const recordingPageQuery = groq`{
  'page': ${recordingPageBaseQuery} { ${recordingPageItem} },
  'recordings': *[_type == 'recording'] { ${recordingItem} },
  ${globalData}
}`

export const eventPageQuery = groq`{
  'page': ${eventPageBaseQuery} { ${eventPageItem} },
  'events': ${futureEventsQuery},
  'pastEvents': ${pastEventsQuery},
  ${globalData}
}`

export const partnerPageQuery = groq`{
  'page': ${partnerPageBaseQuery} { ${partnerPageItem} },
  ${globalData}
}`

export const activityPageQuery = groq`{
  'page': ${activityPageBaseQuery} { ${activityPageItem} },
  'activities': *[_type == 'activity'] { ${activityItem} },
  ${globalData}
}`

export const partnerQuery = groq`*[_type == 'page' && slug.current == $path][0] {
  ${page}
}`

export const singlePartnerQuery = groq`*[_type == 'partner' && slug.current == $slug][0] {
  'parentPageTitle': ${partnerPageBaseQuery}.title,
  ${singlePartnerPageItem}
}`

export const createPageQuery = (query: string) => {
  return groq`{
    'page': ${query},
    ${globalData}
  }`
}
