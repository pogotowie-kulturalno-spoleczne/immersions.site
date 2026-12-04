import { defineArrayMember, defineField, defineType } from 'sanity'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { title, slug, blockContent, textContent, seoFields, pageMetaFields } from '../defaults'

export const partner = defineType({
  name: 'partner',
  title: 'Partners',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Logo', name: 'logo' },
    { title: 'Meta', name: 'meta' },
  ],
  fields: [
    title({ group: 'content' }),
    defineField({
      name: 'longTitle',
      title: 'Long Title',
      type: 'string',
      description: 'This is the title that will be displayed on the partner page. If left empty, the title will be used.',
    }),
    slug({ group: 'content' }),
    textContent({ 
      name: 'introText',
      title: 'Intro Text',
      description: 'Short text that will be displayed in the listing, but also at the top of the partner single page.',
      group: 'content'
    }),
    blockContent({ 
      description: 'The main content of the partner page. This can include images, videos, and text.',
      group: 'content'
    }),
    defineField({
      name: 'url',
      title: 'URL',
      description: 'The URL of the partner website. This will be used for the "Discover more"-button.',
      type: 'url',
      group: 'content',
    }),
    defineField({
      name: 'links',
      title: 'Links',
      description: 'Used for social media etc.',
      type: 'array',
      of : [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: Rule => Rule.required(),
            }),
          ]
        }),
      ],
      group: 'content',
    }),
    defineField({
      name: 'logo',
      title: 'Partner logo',
      type: 'image',
      group: 'logo',
    }),
    defineField({
      name: 'logoHover',
      title: 'Partner logo (hover state)',
      description: 'Used when hovering over the logo.',
      type: 'image',
      group: 'logo',
    }),
    ...pageMetaFields({ group: 'meta' }),
    seoFields({ group: 'meta' }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      media: 'logo',
    },
    prepare({ title, slug, media }) {
      return {
        title,
        subtitle: `/partners/${slug}`,
        media
      }
    }
  }
})
