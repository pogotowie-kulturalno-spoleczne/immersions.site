import { StructureBuilder } from 'sanity/structure';
import { PlayIcon, EditIcon } from '@sanity/icons';
import { apiVersion } from '../env';

const title = 'Recordings';
export const recordingListItem = (S: StructureBuilder) => 
  S.listItem()
    .title(title)
    .icon(PlayIcon)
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
                .schemaType('recordingPage')
                .documentId('recordingPage')
            ),
          S.listItem()
            .title('Recording Items')
            .icon(PlayIcon)
            .child(
              S.documentList()
                .title('Recording')
                .canHandleIntent(() => true)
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