import { defineType } from 'sanity';
import { ActivityIcon } from '@sanity/icons';
import { title, textContent } from '../objects/defaults';

export const activity = defineType({
  name: 'activity',
  title: 'Activites',
  type: 'document',
  icon: ActivityIcon,
  fields: [
    title(),
    textContent(),
  ],
})
