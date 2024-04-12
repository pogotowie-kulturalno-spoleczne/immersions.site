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

export const settingsQuery = groq`*[_type == 'settings'][0]`

const seoFields = groq`
  seo {
    ${seoBaseFields}
    indexPage,
  },
`

export const globalSeoBaseFields = groq`
  indexSite,
  ...seo {
    ${seoBaseFields}
  },
`

export const globalSeoFields = groq`
  'seo': {
    ${globalSeoBaseFields}
  },
`

const contentFields = groq`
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
`

const content = groq`
  content[] { 
    ${contentFields}
  },
`

export const page = groq`
  title,
  slug,
  ${content}
  ${seoFields}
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
  newsletterSignupPrivacyPolicyText[] {
    ${contentFields}
  },
`

export const frontPage = groq`
  title,
  ${content}
  ctaLink {
    ${link}
  },
  ${seoFields}
  ${newsletterSettings}
  ${pageMeta}
  ${socialMediaLinks}
`

export const singleTonPage = groq`
  title,
  ${content}
  ${seoFields}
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
  additionalContent[] {
    title,
    content,
    displayReadMoreLink,
    readMoreLink {
      ${link}
    },
  },
`

export const singlePartnerPageItem = groq`
  ${partnerItem}
  ${seoFields}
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
  privacyPolicyLinkActive,
  privacyPolicyLink {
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
  'settings': ${settingsQuery} { ${settings} },
`
