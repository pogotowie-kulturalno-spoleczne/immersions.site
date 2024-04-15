import { defineField, defineType } from 'sanity'
import { seoFields, title, blockContent, textContent } from '../defaults'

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
    defineField({ 
      name: 'heading', 
      title: 'Heading',
      type: 'string',
      description: 'The title in the header of the front page.',
      group: 'content',
    }),
    
    defineField({ 
      name: 'pageTitle', 
      title: 'Page Title',
      description: 'Used for the title tag in the browser tab. Leave empty to be automatically generated.',
      type: 'string',
      group: 'content',
    }),
    defineField({ 
      name: 'pageDescription', 
      title: 'Page Description',
      type: 'text',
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
    seoFields({ group: 'seo' }),
  ],
})
