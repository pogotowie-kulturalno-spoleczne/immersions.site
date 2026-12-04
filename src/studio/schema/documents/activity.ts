import { defineType } from 'sanity'
import { ActivityIcon } from '@sanity/icons/Activity'
import { title, textContent } from '../defaults'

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
