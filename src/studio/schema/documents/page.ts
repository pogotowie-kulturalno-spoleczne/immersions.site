import { defineType } from 'sanity'
import { DocumentsIcon } from '@sanity/icons'
import { title, slug, blockContent, seoFields } from '../defaults';

export const page = defineType({
  name: 'page',
  title: 'Pages',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ group: 'content' }),
    slug({ group: 'content'}),
    blockContent({ group: 'content' }),
    seoFields({ group: 'seo' }),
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
