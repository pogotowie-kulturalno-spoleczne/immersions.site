import { StructureBuilder } from 'sanity/structure';
import { ActivityIcon } from '@sanity/icons';
import { listItemHelper } from './helpers';

export const activityListItem = (S: StructureBuilder) => listItemHelper({ 
  S, 
  documentType: 'activity', 
  singular: 'Activity', 
  plural: 'Activities', 
  icon: ActivityIcon
})
  