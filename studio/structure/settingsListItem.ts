import { StructureBuilder } from 'sanity/structure'
import { CogIcon } from '@sanity/icons';

export const settingsListItem = (S: StructureBuilder) => 
  S.listItem()
    .title('Settings')
    .icon(CogIcon)
    .id('settings')
    .child(
      S.document()
        .title('Settings')
        .schemaType('settings')
        .documentId('settings')
    )