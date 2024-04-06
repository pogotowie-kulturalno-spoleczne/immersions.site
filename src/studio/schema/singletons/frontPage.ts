import { defineField, defineType } from 'sanity'
import { seoFields, title } from '../defaults'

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
    seoFields({ group: 'seo' }),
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
  ],
})
