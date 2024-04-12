import { type SchemaTypeDefinition } from 'sanity'
import { activity } from './documents/activity'
import { event } from './documents/event'
import { page } from './documents/page'
import { recording } from './documents/recording'
import { partner } from './documents/partner'
import { blockContent } from './objects/blockContent'
import textContent from './objects/textContent'
import { settings } from './singletons/settings'
import { frontPage } from './singletons/frontPage'
import { linkWithTitle, link, optionalLinkWithTitle, optionalLink } from './objects/link'
import socialMediaLinks from './objects/socialMediaLinks'
import { activityPage } from './singletons/activityPage'
import { eventPage } from './singletons/eventPage'
import { recordingPage } from './singletons/recordingPage'
import { partnerPage } from './singletons/partnerPage'
import { seo, seoBase } from './objects/seo'
import menuItem from './objects/menuItem'
import mailchimpConfig from './objects/mailchimpConfig'
import strategicPartner from './objects/strategicPartner'
import logoHeader from './objects/logoHeader'
import embedCode from './objects/embedCode'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects
  seo,
  seoBase,
  menuItem,
  mailchimpConfig,
  strategicPartner,

  // Types
  logoHeader,
  embedCode,
  blockContent,
  textContent,
  linkWithTitle,
  link,
  optionalLinkWithTitle,
  optionalLink,
  socialMediaLinks,

  // Singletons
  frontPage,
  settings,
  activityPage,
  eventPage,
  recordingPage,
  partnerPage,
  
  // Documents
  recording,
  activity,
  page,
  event,
  partner,
]
