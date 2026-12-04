import { defineArrayMember, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons/Image'

export const baseFields = ({ includeLists = true }: any) => {
  const lists = includeLists ? [
    { title: 'Bullet', value: 'bullet' },
    { title: 'Numbered', value: 'number' }
  ] : []

  return defineArrayMember({
    type: 'block',
    styles: [
      { title: 'Normal', value: 'normal' },
      { title: 'H1', value: 'h1' },
      { title: 'H2', value: 'h2' },
      { title: 'H3', value: 'h3' },
      { title: 'H4', value: 'h4' },
      { title: 'H5', value: 'h5' },
      { title: 'H6', value: 'h6' },
      { title: 'Quote', value: 'blockquote' }
    ],
    lists,
    marks: {
      decorators: [
        { title: 'Strong', value: 'strong' },
        { title: 'Emphasis', value: 'em' },
        { title: 'Code', value: 'code' }
      ],
      annotations: [
        {
          title: 'URL',
          name: 'link',
          type: 'object',
          fields: [
            {
              title: 'URL',
              name: 'href',
              type: 'url'
            }, 
            {
              title: 'Open in new tab',
              name: 'blank',
              type: 'boolean'
            },
            {
              title: 'Align',
              name: 'align',
              type: 'string',
              options: {
                layout: 'radio',
                list: ['left', 'center', 'right'],
                direction: 'horizontal'
              },
              initialValue: 'left'
            },
            {
              title: 'Button style?',
              description: 'If checked, the link will be styled as a button.',
              name: 'buttonStyle',
              type: 'boolean'
            }
          ]
        },
      ]
    }
  })
}

export const blockContent = defineType({
  name: 'blockContent',
  title: 'Content',
  type: 'array',
  of: [
    baseFields({ includeLists: true }),
    defineArrayMember({
      type: 'embedCode',
      title: 'Embed Code',
    }),
    defineArrayMember({
      type: 'logoHeader',
      title: 'Header with Logo',
    }),
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: {
        hotspot: false
      }
    }),
  ],
})