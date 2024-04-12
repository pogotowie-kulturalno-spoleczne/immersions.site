import { defineField, defineType } from 'sanity';
import { CodeBlockIcon } from '@sanity/icons'


export default defineType({
  name: 'embedCode',
  title: 'Embed Code',
  type: 'object',
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: 'embedHtml',
      title: 'HTML embed code',
      type: 'text',
    }),
  ]
})