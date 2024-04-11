import { defineType, defineField } from 'sanity';

const baseFields = [
  defineField({
    name: 'metaTitle',
    title: 'Meta Title',
    type: 'string',
  }),
  defineField({
    name: 'metaDescription',
    title: 'Meta Description',
    type: 'text',
  }),
  defineField({
    name: 'openGraphImage',
    title: 'Open Graph Image',
    type: 'image',
  }),
]

export const seoBase = defineType({
  name: 'seoBase',
  title: 'SEO',
  type: 'object',
  fields: baseFields
})

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'indexPage',
      title: 'Index page',
      description: 'Whether the page should be indexed by search engines.',
      type: 'boolean',
      initialValue: true,
    }),
    ...baseFields,
  ],
})