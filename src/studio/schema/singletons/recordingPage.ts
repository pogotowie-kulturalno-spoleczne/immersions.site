import { defineType } from 'sanity'
import { blockContent, seoFields, title } from '../defaults'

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
    blockContent({
      group: 'content',
      description: 'This content will be displayed above the recordings list.',
    }),
    seoFields({ group: 'seo' })
  ],
})
