export const singletonTypes = new Set(['settings', 'frontPage', 'activityPage', 'eventPage', 'partnerPage', 'recordingPage'])
export const singletonActions = new Set(['publish', 'discardChanges', 'restore'])

type ListPages = {
  eventPage: StaticListPage
  activityPage: StaticListPage
  partnerPage: StaticListPage
  recordingPage: StaticListPage
}

export const listPages: ListPages = {
  eventPage: { 
    title: 'Events',
    slug: 'events',
    type: 'eventPage'
  },
  activityPage: {
    title: 'Activities',
    slug: 'activities',
    type: 'activityPage'
  },
  partnerPage: {
    title: 'Partners',
    slug: 'partners',
    type: 'partnerPage'
  },
  recordingPage: {
    title: 'Recordings',
    slug: 'recordings',
    type: 'recordingPage'
  },

}