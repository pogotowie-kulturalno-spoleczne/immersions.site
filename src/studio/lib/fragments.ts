import { frontPageSlug } from '@/constants'
import { groq } from 'next-sanity'
import { listPages } from '../structure/constants'

const generateStaticSlugField = (type: string) => groq`
  'slug': {
    '_type': 'slug',
    'current': '${type}',
  },
`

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
  siteTitle,
  titleDelimiter,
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

export const pageMetaFields = groq`
  pageTitle,
  pageDescription,
`

export const page = groq`
  title,
  slug,
  ${pageMetaFields}
  ${content}
  ${seoFields}
  ${pageMeta}
`

export const link = groq`
  type,
  title,
  dynamicPage->,
  listPage,
  'listPageObject': *[_type == ^.listPage][0] {
    title,
  },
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
  heading,
  ${generateStaticSlugField(frontPageSlug)}
  ${pageMetaFields}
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
  ${pageMetaFields}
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
  ${pageMeta}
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

export const eventPageItem = groq`
  ${singleTonPage}
  ${generateStaticSlugField(listPages.eventPage.slug)}
`

export const recordingPageItem = groq`
  ${singleTonPage}
  ${generateStaticSlugField(listPages.recordingPage.slug)}
`

export const activityPageItem = groq`
  ${singleTonPage}
  ${generateStaticSlugField(listPages.activityPage.slug)}
`

export const partnerPageItem = groq`
  ${singleTonPage}
  ${generateStaticSlugField(listPages.partnerPage.slug)}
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
  ${pageMetaFields}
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
  embedHtmlAspectRatio,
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

export const publicSettings = groq`
  'navigation': ${navigationItems}
  ${globalSeoFields}
  ${footerItems}
`

export const privateSettings = groq`
  ${publicSettings},
  ${mailchimpConfig}
`

export const globalData = groq`
  'settings': ${settingsQuery} { ${publicSettings} },
`
