import { StructureBuilder } from 'sanity/structure';
import { CalendarIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

export const eventListItem = (S: StructureBuilder) => 
  S.listItem()
    .title('Events')
    .icon(CalendarIcon)
    .child(
      S.list()
        .title('Events')
        .items([
          S.listItem()
            .title('Edit page')
            .icon(EditIcon)
            .child(
              S.document()
                .title('Event Page')
                .schemaType('eventPage')
                .documentId('eventPage')
            ),
          S.listItem()
            .title('Event Items')
            .icon(CalendarIcon)
            .child(
              S.documentList()
                .title('Events')
                .apiVersion(apiVersion)
                .filter('_type == "event"')
                .child((documentId) =>
                  S.document()
                    .documentId(documentId)
                    .schemaType('event')
                ),
            ),
        ]),
  )