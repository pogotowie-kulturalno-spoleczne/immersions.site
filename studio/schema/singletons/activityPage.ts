import { defineField, defineType } from 'sanity'

export const activityPage = defineType({
  name: 'activityPage',
  title: 'Activity Page',
  type: 'document',
  fields: [
    defineField({
      name: 'content',
      title: 'Content',
      description: 'This content will be displayed above the activity list.',
      type: 'blockContent',
    }),
  ],
})
