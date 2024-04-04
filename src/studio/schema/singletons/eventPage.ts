import { defineField, defineType } from 'sanity'
import { seoFields, title } from '../defaults'

export const eventPage = defineType({
  name: 'eventPage',
  title: 'Enent Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    defineField({
      name: 'content',
      title: 'Content',
      description: 'This content will be displayed above the event list.',
      type: 'blockContent',
      group: 'content',
    }),
    seoFields({ group: 'seo' })
  ],
})
