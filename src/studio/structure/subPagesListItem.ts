import { StructureBuilder } from 'sanity/structure'
import { getDefaultDocumentNode } from './helpers'

export const subPagesListItem = (S: StructureBuilder) =>
  S.documentTypeListItem('page')
    .title('Sub Pages')
    .child(
      S.documentTypeList('page')
        .title('Sub Pages')
        .child((id) =>
          S.document()
            .documentId(id)
            .schemaType('page')
            .views(getDefaultDocumentNode(S, true))
      ),
    )