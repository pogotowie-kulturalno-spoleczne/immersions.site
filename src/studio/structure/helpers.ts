import {  MenuItem, MenuItemBuilder, StructureBuilder } from 'sanity/structure';
import { EditIcon } from '@sanity/icons';
import React from 'react';

export const getDefaultDocumentNode = (S: StructureBuilder) => {
  return [
    S.view.form().icon(EditIcon),
  ]
}

export const singletonListItem = (
  S: StructureBuilder,
  documentType: string,
  title: string,
  icon: React.ComponentType
) => 
  S.listItem()
    .title(title)
    .icon(icon)
    .id(documentType)
    .child(
      S.document()
        .title(title)
        .schemaType(documentType)
        .documentId(documentType)
    )

export const documentListItem = (
  S: StructureBuilder,
  documentType: string,
  singular: string, 
  plural: string,
  icon: React.ComponentType,
  documentListMenuItems?: (MenuItem | MenuItemBuilder)[] | false
) => 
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
          S.documentTypeListItem(documentType)
            .title(`${singular} Items`)
            .child(
              S.documentTypeList(documentType)
                .menuItems(documentListMenuItems ? documentListMenuItems : (S.documentTypeList(documentType).getMenuItems() || []))
                .child((id) =>
                  S.document()
                    .documentId(id)
                    .schemaType(documentType)
                    .views(getDefaultDocumentNode(S)),
              ),
            )
        ])
    )
  