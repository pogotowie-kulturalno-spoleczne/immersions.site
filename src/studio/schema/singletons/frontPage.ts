import { defineField, defineType } from 'sanity'
import { seoFields, title, blockContent } from '../defaults'

export const frontPage = defineType({
  name: 'frontPage',
  title: 'Front Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Newsletter Signup', name: 'newsletterSignup' },
    { title: 'SEO', name: 'seo' },
  ],
  fields: [
    title({ description: 'The title in the header of the front page.', group: 'content' }),
    blockContent({ group: 'content' }),
    defineField({
      name: 'ctaLink',
      title: 'Call To Action-link',
      type: 'linkWithTitle',
      group: 'content',
    }),
    defineField({
      name: 'socialMediaLinks',
      title: 'Social media links',
      type: 'socialMediaLinks',
      group: 'content',
    }),
    defineField({
      name: 'newsletterSignupActive',
      title: 'Newsletter signup active?',
      type: 'boolean',
      group: 'newsletterSignup',
    }),
    defineField({
      'name': 'newsletterSignupPrivacyPolicyLink',
      'title': 'Newsletter Signup Privacy Policy Link',
      'type': 'link',
      'group': 'newsletterSignup',
    }),
    seoFields({ group: 'seo' }),
  ],
})
