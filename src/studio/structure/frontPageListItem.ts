import { StructureBuilder } from 'sanity/structure'
import { HomeIcon } from '@sanity/icons/Home'
import { singletonListItem } from './helpers'

export const frontPageListItem = (S: StructureBuilder) => singletonListItem(S, 'frontPage', 'Front Page', HomeIcon)