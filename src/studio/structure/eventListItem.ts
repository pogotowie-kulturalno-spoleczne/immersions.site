import { StructureBuilder } from 'sanity/structure'
import { CalendarIcon } from '@sanity/icons/Calendar'
import { documentListItem } from './helpers'
import { SortOrdering } from 'sanity'

export const eventListItem = (S: StructureBuilder) => documentListItem(
  S, 
  'event',
  'Event',
  'Events',
  CalendarIcon,
  [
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
)