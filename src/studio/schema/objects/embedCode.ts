import { defineField, defineType } from 'sanity'
import { CodeBlockIcon } from '@sanity/icons/CodeBlock'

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
    defineField({
      name: 'embedHtmlAspectRatio',
      title: 'Aspect ratio 16:9?',
      description: 'Check this if you want the video to have aspect ratio 16:9. This works best for video embeds.',
      type: 'boolean',
    }),
  ]
})