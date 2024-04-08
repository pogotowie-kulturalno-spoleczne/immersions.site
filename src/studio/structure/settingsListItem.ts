import { StructureBuilder } from 'sanity/structure'
import { CogIcon } from '@sanity/icons';
import { singletonListItem } from './helpers';

export const settingsListItem = (S: StructureBuilder) => singletonListItem(
  S, 
  'settings', 
  'Settings', 
  CogIcon,
  false
)