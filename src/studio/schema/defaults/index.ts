import slugify from 'slugify'
import { Rule, defineField } from 'sanity'
import { validateSlug } from './validation'

export const title = (args: any = {}) => defineField({
  name: 'title',
  title: 'Title',
  type: 'string',
  ...args,
})

export const pageMetaFields = (args: any = {}) => [
  defineField({ 
    name: 'pageTitle', 
    title: 'Page Title',
    description: 'Used for the title in the browser tab. Leave empty to be automatically generated.',
    type: 'string',
    ...args,
  }),
  defineField({ 
    name: 'pageDescription', 
    title: 'Page Description',
    type: 'text',
    ...args,
  }),
]

export const parentPage = (args: any = {}) => defineField({
  name: 'parentPage',
  title: 'Parent Page',
  type: 'reference',
  to: [{ type: 'page' }],
  ...args,
})

export const slug = (args: any = {}) => defineField({
  title: 'Slug',
  name: 'slug',
  type: 'slug',
  description: 'This is used to generate the page URL. Ideally it should not be changed once set.',
  options: {
    source: 'title',
    slugify: (input: string) => slugify(input, { lower: true }),
  },
  validation: (Rule: Rule) => Rule.required().custom(validateSlug),
  ...args,
})

export const textContent = (args: any = {}) => defineField({
  name: 'content',
  title: 'Content',
  type: 'textContent',
  ...args,
})

export const blockContent = (args: any = {}) => defineField({
  name: 'content',
  title: 'Content',
  type: 'blockContent',
  ...args,
})

export const seoFields = (args: any = {}) => defineField({
  name: 'seo',
  title: 'SEO',
  description: 'Search Engine Optimization - use these fields to improve your page\'s visibility in search engines.',
  type: 'seo',
  ...args,
})