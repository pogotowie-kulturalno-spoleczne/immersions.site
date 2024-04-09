import { defineField, defineType } from 'sanity'
import { blockContent, seoFields, title } from '../defaults'

export const activityPage = defineType({
  name: 'activityPage',
  title: 'Activity Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    blockContent({
      description: 'This content will be displayed above the activity list.',
      group: 'content',
    }),
    seoFields({ group: 'seo' })
  ],
})
