import { defineField, defineType } from 'sanity'

export const recordingPage = defineType({
  name: 'recordingPage',
  title: 'Recording Page',
  type: 'document',
  fields: [
    defineField({
      name: 'content',
      title: 'Content',
      description: 'This content will be displayed above the recordings list.',
      type: 'blockContent',
    }),
  ],
})
