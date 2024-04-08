export const singletonTypes = new Set(['settings', 'frontPage', 'activityPage', 'eventPage', 'partnerPage', 'recordingPage'])
export const singletonActions = new Set(['publish', 'discardChanges', 'restore'])
export const listPages: StaticPage[] = [
  { title: 'Events', value: 'events', type: 'eventPage' },
  { title: 'Activities', value: 'activities', type: 'activityPage' },
  { title: 'Partners', value: 'partners', type: 'partnerPage' },
  { title: 'Recordings', value: 'recordings', type: 'recordingPage' },
]