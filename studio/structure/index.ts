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
export const listPages = [
  { title: 'Events', value: 'events' },
  { title: 'Activities', value: 'activities' },
  { title: 'Partners', value: 'partners' },
  { title: 'Recordings', value: 'recordings' },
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