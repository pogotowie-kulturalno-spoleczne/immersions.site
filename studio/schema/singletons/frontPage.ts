import { defineField, defineType } from 'sanity'

export const frontPage = defineType({
  name: 'frontPage',
  title: 'Front Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The title in the header of the front page.',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
