import { type SchemaTypeDefinition } from 'sanity'
import { activity } from './documents/activity'
import { event } from './documents/event'
import { page } from './documents/page'
import { recording } from './documents/recording'
import { partner } from './documents/partner'
import blockContent from './types/blockContent'
import { settings } from './singletons/settings'
import { frontPage } from './singletons/frontPage'
import { linkWithTitle, link } from './types/link'
import socialMediaLinks from './types/socialMediaLinks'
import { activityPage } from './singletons/activityPage'
import { eventPage } from './singletons/eventPage'
import { recordingPage } from './singletons/recordingPage'
import { partnerPage } from './singletons/partnerPage'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Types
  blockContent,
  linkWithTitle,
  link,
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
