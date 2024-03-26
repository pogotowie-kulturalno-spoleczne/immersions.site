import { StructureBuilder } from 'sanity/structure';
import { PlayIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

export const recordingListItem = (S: StructureBuilder) => 
  S.listItem()
    .title('Recordings')
    .icon(PlayIcon)
    .child(
      S.list()
        .title('Recordings')
        .items([
          S.listItem()
            .title('Edit page')
            .icon(EditIcon)
            .child(
              S.document()
                .title('Recordings Page')
                .schemaType('recordingPage')
                .documentId('recordingPage')
            ),
          S.listItem()
            .title('Recording Items')
            .icon(PlayIcon)
            .child(
              S.documentList()
                .title('Recordings')
                .apiVersion(apiVersion)
                .filter('_type == "recording"')
                .child((documentId) =>
                  S.document()
                    .documentId(documentId)
                    .schemaType('recording')
                ),
            ),
        ]),
  )