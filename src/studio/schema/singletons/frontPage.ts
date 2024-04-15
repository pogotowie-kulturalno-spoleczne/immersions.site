import { defineField, defineType } from 'sanity'
import { seoFields, blockContent, textContent, pageMetaFields } from '../defaults'

export const frontPage = defineType({
  name: 'frontPage',
  title: 'Front Page',
  type: 'document',
  groups: [
    { title: 'Content', name: 'content', default: true },
    { title: 'Newsletter Signup', name: 'newsletterSignup' },
    { title: 'Meta', name: 'meta' },
  ],
  fields: [
    defineField({ 
      name: 'heading', 
      title: 'Heading',
      type: 'string',
      description: 'The title in the header of the front page.',
      group: 'content',
    }),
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
    ...pageMetaFields({ group: 'meta' }),
    defineField({
      name: 'newsletterSignupActive',
      title: 'Newsletter signup active?',
      type: 'boolean',
      group: 'newsletterSignup',
    }),
    textContent({
      name: 'newsletterSignupPrivacyPolicyText',
      title: 'Newsletter Signup Privacy Policy Text',
      group: 'newsletterSignup',
    }),
    seoFields({ group: 'meta' }),
  ],
})
