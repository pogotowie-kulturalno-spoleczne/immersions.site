import { defineType } from 'sanity';

export default defineType({
  name: 'logoHeader',
  title: 'Logo Header',
  type: 'object',
  fields: [
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string'
    },
    {
      name: 'size',
      title: 'Size',
      type: 'number',
      initialValue: 1,
      options: {
        list: [
          { title: 'H1', value: 1 },
          { title: 'H2', value: 2 },
          { title: 'H3', value: 3 },
          { title: 'H4', value: 4 },
          { title: 'H5', value: 5 },
          { title: 'H6', value: 6 }
        ],
        layout: 'radio',
        horizontal: true
      }
    }
  ]
})