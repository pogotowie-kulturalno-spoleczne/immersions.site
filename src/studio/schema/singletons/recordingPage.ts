import { defineType } from 'sanity'
import { blockContent, pageMetaFields, seoFields, title } from '../defaults'

export const recordingPage = defineType({
  name: 'recordingPage',
  title: 'Recording Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Meta', name: 'meta' },
  ],
  fields: [
    title({ group: 'content' }),
    blockContent({
      group: 'content',
      description: 'This content will be displayed above the recordings list.',
    }),
    ...pageMetaFields({ group: 'meta' }),
    seoFields({ group: 'meta' })
  ],
})
