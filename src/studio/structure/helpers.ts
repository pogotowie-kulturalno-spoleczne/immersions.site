import {  MenuItem, MenuItemBuilder, StructureBuilder } from 'sanity/structure'
import { EditIcon } from '@sanity/icons/Edit'
import React from 'react'
import { SanityDocument } from 'next-sanity'
import { getProductionUrl } from '../lib/helpers'
import { Iframe } from 'sanity-plugin-iframe-pane'

export const getPreviewView = (S: StructureBuilder) => {
  return S.view
    .component(Iframe)
    .options({
      url: (doc: SanityDocument) => {
        return `${getProductionUrl()}/api/preview?doc=${
          doc._type
        }&slug=${doc?.slug?.current ?? ''}&secret=${process.env.NEXT_PUBLIC_SANITY_PREVIEW_SECRET}`
      },
      showDisplayUrl: true,
      reload: {
        button: true, // default `undefined`
      },
    })
    .title('Preview')
}

export const getDefaultDocumentNode = (S: StructureBuilder, hasPreview: boolean = true) => {
  return [
    S.view.form().icon(EditIcon),
    hasPreview ? getPreviewView(S) : null,
  ].filter(Boolean) as any[]
}

export const singletonListItem = (
  S: StructureBuilder,
  documentType: string,
  title: string,
  icon: React.ComponentType,
  hasPreview: boolean = true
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
        .views(getDefaultDocumentNode(S, hasPreview)),
    )

export const documentListItem = (
  S: StructureBuilder,
  documentType: string,
  singular: string, 
  plural: string,
  icon: React.ComponentType,
  documentListMenuItems?: (MenuItem | MenuItemBuilder)[] | false,
  hasPreview: boolean = true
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
                .views(getDefaultDocumentNode(S, hasPreview)),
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
                    .views(getDefaultDocumentNode(S, hasPreview)),
              ),
            )
        ])
    )
  