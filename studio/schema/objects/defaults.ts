import slugify from 'slugify';
import { defineField } from 'sanity';
import { validateSlug } from './validation';

export const title = (args: any = {}) => defineField({
  ...args,
  name: 'title',
  title: 'Title',
  type: 'string',
});

export const parentPage = (args: any = {}) => defineField({
  ...args,
  name: 'parentPage',
  title: 'Parent Page',
  type: 'reference',
  to: [{ type: 'page' }],
});

export const slug = (args: any = {}) => defineField({
  ...args,
  title: 'Slug',
  name: 'slug',
  type: 'slug',
  description: 'This is used to generate the page URL. Ideally it should not be changed once set.',
  options: {
    source: 'title',
    slugify: (input: string) => slugify(input, { lower: true }),
  },
  validation: (Rule) => Rule.required().custom(validateSlug),
});

export const textContent = (args: any = {}) => defineField({
  ...args,
  name: 'content',
  title: 'Content',
  type: 'text',
});

export const blockContent = (args: any = {}) => defineField({
  ...args,
  name: 'content',
  title: 'Content',
  type: 'blockContent',
});

export const seoFields = (args: any = {}) => defineField({
  ...args,
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    {
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      
    },
    {
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
    },
    {
      name: 'openGraphImage',
      title: 'Open Graph Image',
      type: 'image',
    },
  ],
});