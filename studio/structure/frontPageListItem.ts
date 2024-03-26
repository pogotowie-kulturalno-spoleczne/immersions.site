import { StructureBuilder } from 'sanity/structure'
import { HomeIcon } from '@sanity/icons'

export const frontPageListItem = (S: StructureBuilder) =>
  S.listItem()
  .title('Front Page')
  .id('frontPage')
  .icon(HomeIcon)
  .child(
    S.document()
      .title('Front Page')
      .schemaType('frontPage')
      .documentId('frontPage')
  )