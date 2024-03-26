import { defineField, defineType } from 'sanity'

export const partnerPage = defineType({
  name: 'partnerPage',
  title: 'Partner Page',
  type: 'document',
  fields: [
    defineField({
      name: 'content',
      title: 'Content',
      description: 'This content will be displayed above the partner list.',
      type: 'blockContent',
    }),
  ],
})
