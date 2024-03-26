import { Rule, defineField, defineType } from 'sanity';
import { DocumentsIcon } from '@sanity/icons';
import { title, slug, blockContent, textContent, seoFields } from '../objects/defaults';

export const partner = defineType({
  name: 'partner',
  title: 'Partners',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    slug({ group: 'content' }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'content',
    }),
    textContent({ 
      name: 'intoText',
      title: 'Intro Text',
      validation: (Rule: Rule) => Rule.required(), 
      group: 'content'
    }),
    blockContent({ group: 'content'}),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      group: 'content',
    }),
    defineField({
      name: 'links',
      title: 'Links',
      description: 'Used for social media etc.',
      type: 'array',
      of : [
        {
          name: 'Title',
          title: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'URL',
          title: 'url',
          type: 'url',
          validation: (Rule) => Rule.required(),
        },
      ],
      group: 'content',
    }),
    seoFields({ group: 'seo' }),
  ],
})
