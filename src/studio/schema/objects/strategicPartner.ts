import { defineField, defineType } from 'sanity';
import { linkFields, resolveTitleByLinkType } from './link';
import { title } from '../defaults';

export default defineType({
  name: 'strategicPartner',
  title: 'Strategic Partner',
  type: 'object',
  fields: [
    title(),
    defineField({
      name: 'url',
      title: 'URL',
      description: 'The URL of the partner website. This will be used for the "Discover more"-button.',
      type: 'url',
    }),
    defineField({
      name: 'logo',
      title: 'Partner logo',
      type: 'image',
    }),
    defineField({
      name: 'logoHover',
      title: 'Partner logo (hover state)',
      description: 'Used when hovering over the logo.',
      type: 'image',
    }),
  ],
})