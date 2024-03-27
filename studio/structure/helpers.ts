import { MenuItem, MenuItemBuilder, StructureBuilder } from 'sanity/structure';
import { EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';
import React from 'react';

type Props = {
  S: StructureBuilder,
  documentType: string,
  singular: string,
  plural: string,
  icon: React.ComponentType,
  documentListMenuItems?: (MenuItem | MenuItemBuilder)[] | false,
}

export const listItemHelper = ({ S, documentType, singular, plural, icon, documentListMenuItems = false }: Props) => {
  return S.listItem()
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
                .menuItems(documentListMenuItems ? documentListMenuItems : (S.documentTypeList(documentType).getMenuItems() || []))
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
}
  