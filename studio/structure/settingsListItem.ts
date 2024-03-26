import { StructureBuilder } from 'sanity/structure'
import { CogIcon } from '@sanity/icons';

const title = 'Settings';
export const settingsListItem = (S: StructureBuilder) => 
  S.listItem()
    .title(title)
    .icon(CogIcon)
    .id('settings')
    .child(
      S.document()
        .title(title)
        .schemaType('settings')
        .documentId('settings')
    )