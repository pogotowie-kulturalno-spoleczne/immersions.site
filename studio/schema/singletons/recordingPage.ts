import { defineField, defineType } from 'sanity'
import { seoFields, title } from '../defaults'

export const recordingPage = defineType({
  name: 'recordingPage',
  title: 'Recording Page',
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
      description: 'This content will be displayed above the recordings list.',
      type: 'blockContent',
      group: 'content',
    }),
    seoFields({ group: 'seo' })
  ],
})
