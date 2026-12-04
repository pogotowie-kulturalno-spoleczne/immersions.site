import { defineField, defineType } from 'sanity'
import { PlayIcon } from '@sanity/icons/Play'
import { textContent, title } from '../defaults'

export const recording = defineType({
  name: 'recording',
  title: 'Recordings',
  type: 'document',
  icon: PlayIcon,
  fields: [
    title(),
    textContent(),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'Publish date.',
      type: 'date',
    }),
    defineField({
      name: 'activity',
      title: 'Activity',
      type: 'reference',
      to: [{ type: 'activity' }],
    }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      initialValue: 'imageWithLink',
      options: {
        layout: 'radio',
        direction: 'horizontal',
        list: [
          { title: 'Image with link', value: 'imageWithLink' },
          { title: 'Embed HTML', value: 'embedHtml' },
        ],
      },
    }),
    defineField({
      name: 'embedHtml',
      title: 'HTML embed code',
      type: 'text',
      hidden: ({ document }) => document?.type !== 'embedHtml',
    }),
    defineField({
      name: 'embedHtmlAspectRatio',
      title: 'Aspect ratio 16:9?',
      description: 'Check this if you want the video to have aspect ratio 16:9. This works best for video embeds.',
      type: 'boolean',
      hidden: ({ document }) => document?.type !== 'embedHtml',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      hidden: ({ document }) => document?.type !== 'imageWithLink',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'linkWithTitle',
      hidden: ({ document }) => document?.type !== 'imageWithLink',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
    },
    prepare({ title, date }) {
      return {
        title,
        subtitle: date,
      }
    }
  }
})
