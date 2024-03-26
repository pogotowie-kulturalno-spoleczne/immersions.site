import { StructureBuilder } from 'sanity/structure';
import { CalendarIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

const title = 'Events';
export const eventListItem = (S: StructureBuilder) => 
  S.listItem()
    .title(title)
    .icon(CalendarIcon)
    .child(
      S.list()
        .title(title)
        .items([
          S.listItem()
            .title('Edit page')
            .icon(EditIcon)
            .child(
              S.document()
                .title(`${title} Page`)
                .schemaType('eventPage')
                .documentId('eventPage')
            ),
          S.listItem()
            .title('Event Items')
            .icon(CalendarIcon)
            .child(
              S.documentList()
                .title('Event')
                .canHandleIntent(() => true)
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