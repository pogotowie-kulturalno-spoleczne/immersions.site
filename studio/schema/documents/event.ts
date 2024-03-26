import { defineArrayMember, defineField, defineType } from 'sanity'
import { title, slug, textContent, seoFields } from '../objects/defaults';
import { CalendarIcon } from '@sanity/icons';

export const event = defineType({
  name: 'event',
  title: 'Events',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    slug({ group: 'content' }),
    textContent({ group: 'content' }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      group: 'content'
    }),
    defineField({
      name: 'activity',
      title: 'Activity',
      type: 'reference',
      to: [{ type: 'activity' }],
      group: 'content'
    }),
    defineField({
      name: 'linkTitle',
      title: 'Link Title',
      description: 'This text will be displayed above the links.',
      type: 'string',
      group: 'content'
    }),
    defineField({
      name: 'links',
      title: 'Links',
      description: 'Used for registration etc.',
      type: 'array',
      of : [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            }),
          ]
        })
      ],
      group: 'content',
    }),
    seoFields({ group: 'seo' }),
  ],
})
