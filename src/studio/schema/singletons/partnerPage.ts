import { defineField, defineType } from 'sanity'
import { blockContent, seoFields, title } from '../defaults'

export const partnerPage = defineType({
  name: 'partnerPage',
  title: 'Partner Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    blockContent({
      description: 'This content will be displayed above the partner list.',
      group: 'content',
    }),
    defineField({
      name: 'partners',
      title: 'Partners',
      type: 'array',
      of: [{
        type: 'reference',
        to: [{ type: 'partner' }],
      }],
      group: 'content',
    }),
    seoFields({ group: 'seo' })
  ],
})
