import { defineType } from 'sanity'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { title, slug, blockContent, seoFields, pageMetaFields } from '../defaults'

export const page = defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Meta', name: 'meta' },
  ],
  fields: [
    title({ group: 'content' }),
    slug({ group: 'content'}),
    blockContent({ group: 'content' }),
    ...pageMetaFields({ group: 'meta' }),
    seoFields({ group: 'meta' }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current'
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle: `/${subtitle.replace(/^\//, '')}`
      }
    }
  }
})
