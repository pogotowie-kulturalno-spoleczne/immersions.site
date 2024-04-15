import { defineArrayMember, defineField, defineType } from 'sanity'
import { blockContent, pageMetaFields, seoFields, title } from '../defaults'

export const partnerPage = defineType({
  name: 'partnerPage',
  title: 'Partner Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Meta', name: 'meta' },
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
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'partner' }],
        }),
      ],
      group: 'content',
    }),
    defineField({
      name: 'additionalContent',
      title: 'Additional Content',
      description: 'This items will be displayed below the partner list.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required(),
            }),
            blockContent(),
            defineField({
              name: 'displayReadMoreLink',
              title: 'Display Read More-Link?',
              type: 'boolean',
            }),
            defineField({
              name: 'readMoreLink',
              title: 'Read More-Link',
              type: 'optionalLinkWithTitle',
              hidden: ({ parent }) => !parent.displayReadMoreLink,
            }),
          ]
        }),
      ],
      group: 'content',
    }),
    ...pageMetaFields({ group: 'meta' }),
    seoFields({ group: 'meta' })
  ],
})
