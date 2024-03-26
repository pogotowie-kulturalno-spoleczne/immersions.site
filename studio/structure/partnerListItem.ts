import { StructureBuilder } from 'sanity/structure';
import { StarIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

const title = 'Partners';
export const partnerListItem = (S: StructureBuilder) => 
  S.listItem()
    .title(title)
    .icon(StarIcon)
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
                .schemaType('partnerPage')
                .documentId('partnerPage')
            ),
          S.listItem()
            .title('Partner Items')
            .icon(StarIcon)
            .child(
              S.documentList()
                .title('Partner')
                .canHandleIntent(() => true)
                .apiVersion(apiVersion)
                .filter('_type == "partner"')
                .child((documentId) =>
                  S.document()
                    .documentId(documentId)
                    .schemaType('partner')
                ),
            ),
        ]),
  )