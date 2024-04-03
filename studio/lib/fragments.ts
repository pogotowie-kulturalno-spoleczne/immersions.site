import { groq } from 'next-sanity'

export const pageMeta = groq`
  _type,
  _rev,
  _id,
  _updatedAt,
  _createdAt,
`

export const page = groq`
  title,
  slug,
  content,
  seo,
  ${pageMeta}
`

export const frontPage = groq`
  title,
  seo,
  ${pageMeta}
`

export const singleTonPage = groq`
  title,
  content,
  seo,
  ${pageMeta}
`

export const partnerItem = groq`
  title,
  longTitle,
  slug,
  logo->,
  introText,
  content,
  url,
  links,
`

export const eventPage = singleTonPage
export const activityPage = singleTonPage
export const recordingPage = singleTonPage
export const partnerPage = singleTonPage
export const singlePartnerPage = groq`
  ${partnerItem}
  ${pageMeta}
`

export const link = groq`
  dynamicPage->,
  listPage,
  url,
  targetBlank,
`

export const linkWithTitle = groq`
  title,
  ${link}
`

export const eventItem = groq`
  title,
  content,
  activity->,
  linkTitle,
  links,
`

export const activityItem = groq`
  title,
  content,
`

export const recordingItem = groq`
  title,
  date,
  activitiy->,
  type,
  embedHtml,
  image->,
  linkWithTitle,
`

export const settings = groq`
  'menuItems': menuItems[] {
    ${linkWithTitle}
  },
  fundingNoteLink {
    ${linkWithTitle}
  },
  socialMediaLinks {
    soundcloudUrl,
    instagramUrl,
    youtubeUrl,
    facebookUrl,
  },
`

export const globalData = groq`
  'settings': *[_type == 'settings'][0] {
    ${settings}
  },
`
