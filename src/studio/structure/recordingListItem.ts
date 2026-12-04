import { StructureBuilder } from 'sanity/structure'
import { PlayIcon } from '@sanity/icons/Play'
import { documentListItem } from './helpers'

export const recordingListItem = (S: StructureBuilder) => documentListItem(
  S, 
  'recording',
  'Recording',
  'Recordings',
  PlayIcon
)
