import { StructureBuilder } from 'sanity/structure';
import { PlayIcon } from '@sanity/icons';
import { documentListItem } from './helpers';

export const recordingListItem = (S: StructureBuilder) => documentListItem(
  S, 
  'recording',
  'Recording',
  'Recordings',
  PlayIcon
)
