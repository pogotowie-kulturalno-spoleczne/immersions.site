import { defineField, defineType } from 'sanity';
import { PlayIcon } from '@sanity/icons';
import { title, slug, textContent, seoFields } from '../objects/defaults';

export const recording = defineType({
  name: 'recording',
  title: 'Recordings',
  type: 'document',
  icon: PlayIcon,
  fields: [
    title(),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'datetime',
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
      name: 'image',
      title: 'Image',
      type: 'image',
      hidden: ({ document }) => document?.type !== 'imageWithLink',
    }),
    defineField({
      name: 'linkWithTitle',
      title: 'Link',
      type: 'link',
      hidden: ({ document }) => document?.type !== 'imageWithLink',
    }),
  ],
})
