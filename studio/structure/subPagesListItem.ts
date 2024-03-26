import { StructureBuilder } from 'sanity/structure'
import { apiVersion } from '../env'

export const subPagesListItem = (S: StructureBuilder) =>
  S.listItem()
    .title('Subpages')
    .id('Subpages')
    .child(
      S.documentTypeList('page')
        .title('Subpages')
        .apiVersion(apiVersion)
        .filter('_type == "page"')
        .child((documentId: string) =>
          S.document()
            .documentId(documentId)
            .schemaType('page')
        ),
    )