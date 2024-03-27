import { StructureBuilder } from 'sanity/structure';
import { CalendarIcon } from '@sanity/icons';
import { listItemHelper } from './helpers';
import { SortOrdering } from 'sanity';

export const eventListItem = (S: StructureBuilder) => {
  return listItemHelper({ 
    S, 
    documentType: 'event',
    singular: 'Event',
    plural: 'Events',
    icon: CalendarIcon,
    documentListMenuItems: [
      ...(S.documentTypeList('event').getMenuItems() ?? []),
      S.orderingMenuItem({
        title: 'Event date ascending', 
        by: [{ field: 'date', direction: 'asc' }]
      } as SortOrdering),
      S.orderingMenuItem({
        title: 'Event date descending', 
        by: [{ field: 'date', direction: 'desc' }]
      } as SortOrdering)
    ]
  })
}