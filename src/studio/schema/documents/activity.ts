import { defineType } from 'sanity';
import { ActivityIcon } from '@sanity/icons';
import { title, textContent, slug } from '../defaults';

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
