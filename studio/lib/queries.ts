import { frontPage, globalData, eventPage, recordingPage, singlePartnerPage, partnerPage, activityPage, eventItem, activityItem, recordingItem, partnerItem, page } from './fragments'
import { groq } from 'next-sanity'

export const frontPageQuery = groq`*[_type == 'frontPage'][0]{
  ${frontPage}
}`

export const pageQuery = groq`*[_type == 'page' && slug.current == $path][0]{
  ${page}
}`

export const sitemapQuery = groq `{
  'pages': *[_type == 'page'] { ${page} },
  'partners': *[_type == 'partner'] { ${singlePartnerPage} },
  'activityPage': *[_type == 'activityPage'][0]{ ${activityPage} },
  'eventPage': *[_type == 'eventPage'][0]{ ${eventPage} },
  'partnerPage': *[_type == 'partnerPage'][0]{ ${partnerPage} },
  'recordingPage': *[_type == 'recordingPage'][0]{ ${recordingPage} },
  'frontPage': *[_type == 'frontPage'][0]{ ${frontPage} },
}`

export const recordingPageQuery = groq`{
  'page': *[_type == 'recordingPage'][0]{ ${recordingPage} },
  'recordings': *[_type == 'recording']{ ${recordingItem} },
  ${globalData}
}`

export const eventPageQuery = groq`{
  'page': *[_type == 'eventPage'][0]{ ${eventPage} },
  'events': *[_type == 'event' && dateTime(date + 'T23:59:59Z') >= dateTime(now())] { ${eventItem} },
  'pastEvents': *[_type == 'event' && dateTime(date + 'T23:59:59Z') < dateTime(now())],
  ${globalData}
}`

export const partnerPageQuery = groq`{
  'page': *[_type == 'partnerPage'][0]{ ${partnerPage} },
  'partners': *[_type == 'partner']{ ${partnerItem} },
  ${globalData}
}`

export const activityPageQuery = groq`{
  'page': *[_type == 'activityPage'][0]{ ${activityPage} },
  'activities': *[_type == 'activity']{ ${activityItem} },
  ${globalData}
}`

export const partnerQuery = groq`*[_type == 'page' && slug.current == $path][0]{
  ${page}
}`

export const singlePartnerQuery = groq`*[_type == 'partner' && slug.current == $slug][0]{
  ${singlePartnerPage}
}`

export const createPageQuery = (query: string) => {
  return groq`{
    'page': ${query},
    ${globalData}
  }`
}
