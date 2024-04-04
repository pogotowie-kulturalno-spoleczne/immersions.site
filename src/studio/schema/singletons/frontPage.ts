import { defineType } from 'sanity'
import { seoFields, title } from '../defaults'

export const frontPage = defineType({
  name: 'frontPage',
  title: 'Front Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({
      description: 'The title in the header of the front page.',
      group: 'content',
    }),
    seoFields({ group: 'seo' }),
  ],
})
