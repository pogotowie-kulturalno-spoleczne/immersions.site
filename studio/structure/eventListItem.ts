import { StructureBuilder } from 'sanity/structure';
import { CalendarIcon } from '@sanity/icons';
import { listItemHelper } from './helpers';

export const eventListItem = (S: StructureBuilder) => listItemHelper({ 
  S, 
  documentType: 'event',
  singular: 'Event',
  plural: 'Events',
  icon: CalendarIcon
})