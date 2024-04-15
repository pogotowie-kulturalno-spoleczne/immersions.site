import { defineField, defineType } from 'sanity'
import { blockContent, pageMetaFields, seoFields, title } from '../defaults'

export const eventPage = defineType({
  name: 'eventPage',
  title: 'Event Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Meta', name: 'meta' },
  ],
  fields: [
    title({ group: 'content' }),
    blockContent({
      description: 'This content will be displayed above the event list.',
      group: 'content',
    }),
    ...pageMetaFields({ group: 'meta' }),
    seoFields({ group: 'meta' })
  ],
})
