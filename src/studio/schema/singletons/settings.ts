import { defineArrayMember, defineField, defineType } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  groups: [
    { title: 'Menu', name: 'menu', default: true },
    { title: 'Footer', name: 'footer' },
    { title: 'Social media', name: 'socialMedia' },
    { title: 'SEO', name: 'seo' },
    { title: 'Mailchimp Settings', name: 'mailchimpSettings' },
  ],
  fields: [
    defineField({
      name: 'menuItems',
      title: 'Menu items',
      type: 'array',
      group: 'menu',
      of: [
        defineArrayMember({
          type: 'menuItem',
        })
      ],
    }),
    defineField({
      name: 'mailchimpConfig',
      title: 'Mailchimp config',
      description: 'Mailchimp configuration used for the newsletter signup.',
      type: 'mailchimpConfig',
      group: 'mailchimpSettings',
    }),
    defineField({
      name: 'fundingNoteLink',
      title: 'Funding note link',
      description: 'Link to a page with information about EU-funding.',
      type: 'linkWithTitle',
      group: 'footer',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      description: 'Fallback SEO settings. This information will be used if no other SEO-data is specified for a page.',
      group: 'seo',
    }),
    defineField({
      name: 'socialMediaLinks',
      title: 'Social media links',
      type: 'socialMediaLinks',
      group: 'socialMedia',
    }),
  ],
})
