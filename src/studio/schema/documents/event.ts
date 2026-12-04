import { defineArrayMember, defineField, defineType } from 'sanity'
import { title, textContent } from '../defaults'
import { CalendarIcon } from '@sanity/icons/Calendar'

export const event = defineType({
  name: 'event',
  title: 'Events',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    title(),
    textContent(),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
    }),
    defineField({
      name: 'activity',
      title: 'Activity',
      type: 'reference',
      to: [{ type: 'activity' }],
    }),
    defineField({
      name: 'linkTitle',
      title: 'Link Title',
      description: 'This text will be displayed above the links.',
      type: 'string',
    }),
    defineField({
      name: 'links',
      title: 'Links',
      description: 'Used for registration etc.',
      type: 'array',
      of : [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: Rule => Rule.required(),
            }),
            defineField({
              name: 'shouldExpire',
              title: 'Should expire when event is over?',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              description: 'If empty, the link will display "Coming soon" when clicked or hovered over.'
            }),
          ]
        })
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      activity: 'activity.title',
    },
    prepare({ title, activity, date }) {
      return {
        title,
        subtitle: [activity, date].filter(Boolean).join(' - ')
      }
    }
  }
})
