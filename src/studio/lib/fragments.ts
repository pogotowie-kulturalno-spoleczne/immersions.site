import { groq } from 'next-sanity'

export const pageMeta = groq`
  _type,
  _rev,
  _id,
  _updatedAt,
  _createdAt,
`

const seoBaseFields = groq`
  metaTitle,
  metaDescription,
  openGraphImage {
    asset->,
  },
`

const seoFields = groq`
  ${seoBaseFields}
  indexPage,
`

const globalSeoFields = groq`
  'seo': {
    indexSite,
    ...seo {
      ${seoBaseFields}
    }
  },
`

const content = groq`
  content[] { 
    ...,
    _type == 'image' => {
      asset->,
    },
    _type == 'logoHeader' => {
      logo {
        asset->,
      },
      title,
      size,
    },
  },
`

export const page = groq`
  title,
  slug,
  ${content}
  seo {
    ${seoFields}
  },
  ${pageMeta}
`

export const link = groq`
  type,
  title,
  dynamicPage->,
  listPage,
  url,
  targetBlank,
`

export const socialMediaLinks = groq`
  socialMediaLinks {
    soundcloudUrl,
    instagramUrl,
    youtubeUrl,
    facebookUrl,
  },
`

export const newsletterSettings = groq`
  newsletterSignupActive,
  newsletterSignupPrivacyPolicyLink {
    ${link}
  },
`

export const frontPage = groq`
  title,
  ${content}
  ctaLink {
    ${link}
  },
  seo {
    ${seoFields}
  },
  ${newsletterSettings}
  ${pageMeta}
  ${socialMediaLinks}
`

export const singleTonPage = groq`
  title,
  ${content}
  seo {
    ${seoFields}
  },
  ${pageMeta}
`

export const partnerItem = groq`
  title,
  longTitle,
  slug,
  logo {
    asset->,
  },
  logoHover {
    asset->,
  },
  introText,
  ${content}
  url,
  links,
`

export const strategicPartnerItem = groq`
  title,
  logo {
    asset->,
  },
  logoHover {
    asset->,
  },
  url,
`

export const eventPageItem = singleTonPage
export const activityPageItem = singleTonPage
export const recordingPageItem = singleTonPage
export const partnerPageItem = groq`
  ${singleTonPage}
  partners[]->{
    ${partnerItem}
  },
`

export const singlePartnerPageItem = groq`
  ${partnerItem}
  ${pageMeta}
`

export const linkWithTitle = groq`
  title,
  ${link}
`

export const eventItem = groq`
  title,
  content,
  date,
  activity->,
  linkTitle,
  links,
`

export const activityItem = groq`
  ${pageMeta}
  title,
  content,
`

export const recordingItem = groq`
  title,
  content,
  date,
  activity->,
  type,
  embedHtml,
  image {
    asset->,
  },
  link {
    ${linkWithTitle}
  },
`

export const footerItems = groq`
  fundingNoteLink {
    ${linkWithTitle}
  },
  partners[]->{
    ${partnerItem}
  },
  strategicPartners[] {
    ${strategicPartnerItem}
  },
  strategicPartnersLink {
    ${link}
  },
`

export const navigationItems = groq`
  menuItems[] {
    ${linkWithTitle}
  },
`

export const mailchimpConfig = groq`
  mailchimpConfig {
    apiKey,
    listId,
    dataCenter,
  },
`

export const layoutData = groq`
  'menuItems': ${navigationItems}
  ${footerItems}
`

export const settings = groq`
  'menuItems': ${navigationItems}
  ${globalSeoFields}
  ${footerItems}
  ${mailchimpConfig}
`

export const globalData = groq`
  'settings': *[_type == 'settings'][0] {
    ${settings}
  },
`
