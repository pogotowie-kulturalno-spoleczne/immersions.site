import { StructureBuilder } from 'sanity/structure'
import { ActivityIcon } from '@sanity/icons'
import { documentListItem } from './helpers'

export const activityListItem = (S: StructureBuilder) => documentListItem( 
  S, 
  'activity', 
  'Activity', 
  'Activities', 
  ActivityIcon
)