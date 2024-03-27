import { StructureBuilder } from 'sanity/structure';
import { StarIcon } from '@sanity/icons';
import { listItemHelper } from './helpers';

export const partnerListItem = (S: StructureBuilder) => listItemHelper({ 
  S, 
  documentType: 'partner', 
  singular: 'Partner', 
  plural: 'Partners', 
  icon: StarIcon
})