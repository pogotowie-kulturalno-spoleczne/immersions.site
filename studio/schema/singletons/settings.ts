import { defineArrayMember, defineField, defineType } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  groups: [
    {
      title: 'Header',
      name: 'header',
    },
    {
      title: 'Footer',
      name: 'footer',
    },
    {
      title: 'Social media',
      name: 'socialMedia',
    },
  ],
  fields: [
    defineField({
      name: 'menuItems',
      title: 'Menu items',
      type: 'array',
      group: 'header',
      of: [
        defineArrayMember({
          type: 'linkWithTitle',
          title: 'Link',
        })
      ],
    }),
    defineField({
      name: 'fundingNoteLink',
      title: 'Funding note link',
      description: 'Link to a page with information about EU-funding.',
      type: 'linkWithTitle',
      group: 'footer',
    }),
    defineField({
      name: 'socialMediaLinks',
      title: 'Social media links',
      type: 'socialMediaLinks',
      group: 'socialMedia',
    }),
  ],
})
