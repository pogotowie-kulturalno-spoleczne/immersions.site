import { StructureBuilder } from 'sanity/structure'
import { CogIcon } from '@sanity/icons/Cog'
import { singletonListItem } from './helpers'

export const settingsListItem = (S: StructureBuilder) => singletonListItem(
  S, 
  'settings', 
  'Settings', 
  CogIcon,
  false
)