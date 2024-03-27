import { StructureBuilder } from 'sanity/structure';
import { PlayIcon } from '@sanity/icons';
import { listItemHelper } from './helpers';

export const recordingListItem = (S: StructureBuilder) => listItemHelper({ 
  S, 
  documentType: 'recording',
  singular: 'Recording',
  plural: 'Recordings',
  icon: PlayIcon
})
