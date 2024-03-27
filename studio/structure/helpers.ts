import { StructureBuilder } from 'sanity/structure';
import { EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';
import React from 'react';

type Props = {
  S: StructureBuilder,
  documentType: string,
  singular: string,
  plural: string,
  icon: React.ComponentType
}

export const listItemHelper = ({ S, documentType, singular, plural, icon }: Props) => 
  S.listItem()
    .title(plural)
    .icon(icon)
    .child(
      S.list()
        .title(plural)
        .items([
          S.listItem()
            .title('Edit page')
            .icon(EditIcon)
            .child(
              S.document()
                .title(`${plural} Page`)
                .schemaType(`${documentType}Page`)
                .documentId(`${documentType}Page`)
            ),
          S.listItem()
            .title(`${singular} Items`)
            .icon(icon)
            .child(
              S.documentList()
                .title(singular)
                .canHandleIntent(() => true)
                .apiVersion(apiVersion)
                .filter(`_type == "${documentType}"`)
                .child((documentId) =>
                  S.document()
                    .documentId(documentId)
                    .schemaType(documentType)
                ),
            ),
        ])
  )