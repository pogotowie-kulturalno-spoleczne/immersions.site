import { StructureBuilder, StructureToolOptions } from 'sanity/structure'
import { activityListItem } from './activityListItem'
import { eventListItem } from './eventListItem'
import { recordingListItem } from './recordingListItem'
import { frontPageListItem } from './frontPageListItem'
import { subPagesListItem } from './subPagesListItem'
import { settingsListItem } from './settingsListItem'
import { partnerListItem } from './partnerListItem'

export const singletonTypes = new Set(['settings', 'frontPage', 'activityPage', 'eventPage', 'partnerPage', 'recordingPage'])
export const singletonActions = new Set(['publish', 'discardChanges', 'restore'])
export const listPages: StaticPage[] = [
  { title: 'Events', value: 'events', type: 'eventPage' },
  { title: 'Activities', value: 'activities', type: 'activityPage' },
  { title: 'Partners', value: 'partners', type: 'partnerPage' },
  { title: 'Recordings', value: 'recordings', type: 'recordingPage' },
]

export const structureConfig: StructureToolOptions = {
  structure: (S: StructureBuilder) => 
    S.list()
      .title('Content')
      .items([
        frontPageListItem(S),
        subPagesListItem(S),
        S.divider(),
        eventListItem(S),
        recordingListItem(S),
        activityListItem(S),
        partnerListItem(S),
        S.divider(),
        settingsListItem(S),
        S.documentTypeListItem('media.tag'),
      ])
}