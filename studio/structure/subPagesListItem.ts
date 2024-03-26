import { StructureBuilder } from 'sanity/structure'
import { apiVersion } from '../env'

const title = 'Sub pages';
export const subPagesListItem = (S: StructureBuilder) =>
  S.listItem()
    .title(title)
    .id('subpages')
    .child(
      S.documentTypeList('page')
        .title(title)
        .apiVersion(apiVersion)
        .filter('_type == "page"')
        .child((documentId: string) =>
          S.document()
            .documentId(documentId)
            .schemaType('page')
        ),
    )