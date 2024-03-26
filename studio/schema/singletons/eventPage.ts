import { defineField, defineType } from 'sanity'

export const eventPage = defineType({
  name: 'eventPage',
  title: 'Enent Page',
  type: 'document',
  fields: [
    defineField({
      name: 'content',
      title: 'Content',
      description: 'This content will be displayed above the event list.',
      type: 'blockContent',
    }),
  ],
})
