import { StructureBuilder } from 'sanity/structure';
import { ActivityIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

const title = 'Activities';
export const activityListItem = (S: StructureBuilder) => 
  S.listItem()
    .title(title)
    .icon(ActivityIcon)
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
                .schemaType('activityPage')
                .documentId('activityPage')
            ),
          S.listItem()
            .title('Activity Items')
            .icon(ActivityIcon)
            .child(
              S.documentList()
                .title('Activity')
                .canHandleIntent(() => true)
                .apiVersion(apiVersion)
                .filter('_type == "activity"')
                .child((documentId) =>
                  S.document()
                    .documentId(documentId)
                    .schemaType('activity')
                ),
            ),
        ]),
  )