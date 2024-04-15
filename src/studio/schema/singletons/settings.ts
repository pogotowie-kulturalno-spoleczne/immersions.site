import { defineArrayMember, defineField, defineType } from 'sanity'

export const settings = defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  groups: [
    { title: 'Menu', name: 'menu', default: true },
    { title: 'Footer', name: 'footer' },
    { title: 'Meta', name: 'meta' },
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
      name: 'partners',
      title: 'Partners',
      description: 'List of partners to be displayed in the footer.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'partner' }],
        })
      ],
      group: 'footer',
    }),
    defineField({
      name: 'strategicPartners',
      title: 'Strategic partners',
      description: 'List of strategic partners to be displayed in the footer.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'strategicPartner',
          title: 'Strategic partner',
          type: 'strategicPartner',
        })
      ],
      group: 'footer',
    }),
    defineField({
      name: 'strategicPartnersLink',
      title: 'Strategic Partners link',
      description: 'Link to a page with information about the strategi partners.',
      type: 'link',
      group: 'footer',
    }),
    defineField({
      name: 'privacyPolicyLinkActive',
      title: 'Display privacy policy link?',
      description: 'Whether the privacy policy link should be displayed in the footer.',
      type: 'boolean',
      group: 'footer',
    }),
    defineField({
      name: 'privacyPolicyLink',
      title: 'Privacy policy link',
      description: 'Link to a page with the privacy policy.',
      type: 'optionalLinkWithTitle',
      group: 'footer',
      hidden: ({ document }) => !document?.privacyPolicyLinkActive,
    }),
    
    defineField({
      name: 'siteTitle',
      title: 'Site title',
      description: 'Used for generating titles.',
      type: 'string',
      group: 'meta',
    }),
    defineField({
      name: 'titleDelimiter',
      title: 'Title delimiter',
      description: 'Used for generating titles.',
      type: 'string',
      group: 'meta',
    }),
    defineField({
      name: 'indexSite',
      title: 'Index site',
      description: 'Whether the site should be indexed by search engines.',
      type: 'boolean',
      group: 'meta',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seoBase',
      description: 'Fallback SEO settings. This information will be used if no other SEO-data is specified for a page.',
      group: 'meta',
    }),
  ],
})
