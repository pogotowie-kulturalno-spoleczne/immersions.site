import { StructureBuilder } from 'sanity/structure';
import { ActivityIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

export const activityListItem = (S: StructureBuilder) => 
  S.listItem()
    .title('Activities')
    .icon(ActivityIcon)
    .child(
      S.list()
        .title('Activities')
        .items([
          S.listItem()
            .title('Edit page')
            .icon(EditIcon)
            .child(
              S.document()
                .title('Activity Page')
                .schemaType('activityPage')
                .documentId('activityPage')
            ),
          S.listItem()
            .title('Activity Items')
            .icon(ActivityIcon)
            .child(
              S.documentList()
                .title('Activities')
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