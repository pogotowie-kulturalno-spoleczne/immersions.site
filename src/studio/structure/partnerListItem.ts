import { StructureBuilder } from 'sanity/structure'
import { StarIcon } from '@sanity/icons/Star'
import { documentListItem } from './helpers'

export const partnerListItem = (S: StructureBuilder) => documentListItem( 
  S, 
  'partner', 
  'Partner', 
  'Partners', 
  StarIcon
)