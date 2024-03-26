import { StructureBuilder, StructureToolOptions } from 'sanity/structure'
import { activityListItem } from './activityListItem'
import { eventListItem } from './eventListItem'
import { recordingListItem } from './recordingListItem'
import { frontPageListItem } from './frontPageListItem'
import { subPagesListItem } from './subPagesListItem'
import { settingsListItem } from './settingsListItem';
import { partnerListItem } from './partnerListItem'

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