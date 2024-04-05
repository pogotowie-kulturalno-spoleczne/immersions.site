import { defineArrayMember, defineField, defineType } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  groups: [
    { title: 'Header', name: 'header', default: true },
    { title: 'Footer', name: 'footer' },
    { title: 'Mailchimp Settings', name: 'mailchimpSettings' },
    { title: 'Social media', name: 'socialMedia' },
  ],
  fields: [
    defineField({
      name: 'menuItems',
      title: 'Menu items',
      type: 'array',
      group: 'header',
      of: [
        defineArrayMember({
          type: 'menuItem',
        })
      ],
    }),
    defineField({
      name: 'newsletterSignupActive',
      title: 'Newsletter signup active?',
      type: 'boolean',
      group: 'header',
    }),
    defineField({
      'name': 'newsletterSignupPrivacyPolicyLink',
      'title': 'Newsletter Signup Privacy Policy Link',
      'type': 'link',
      'group': 'header',
    }),
    defineField({
      name: 'mailchimpConfig',
      title: 'Mailchimp config',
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
      name: 'socialMediaLinks',
      title: 'Social media links',
      type: 'socialMediaLinks',
      group: 'socialMedia',
    }),
  ],
})
