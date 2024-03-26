import { CustomValidatorResult, FieldDefinition, defineField, defineType } from 'sanity';

const linkFields = (includeTitle: boolean = false) => [
  defineField({
    name: 'type',
    title: 'Type',
    type: 'string',
    initialValue: 'internal',
    options: {
      layout: 'radio',
      direction: 'horizontal',
      list: [
        { title: 'Internal', value: 'internal' },
        { title: 'External', value: 'external' },
      ],
    },
  }),
  defineField({
    name: 'internalLink',
    title: 'Page',
    type: 'reference',
    to: [{ type: 'page' }],
    hidden: ({ parent }) => parent?.type !== 'internal',
    validation: (Rule) => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (context?.parent?.type === 'internal' && !value) {
        return 'Page is required';
      }
      return true;
    }),
  }),
  defineField({
    name: 'externalLink',
    title: 'URL',
    type: 'url',
    hidden: ({ parent }) => parent?.type !== 'external',
    validation: (Rule) => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (context?.parent?.type === 'external' && !value) {
        return 'URL is required';
      }
      return true;
    }),
  }),
  includeTitle ? defineField({
    title: 'Title',
    name: 'Title',
    type: 'string',
    description: 'If left empty, the URL/title of the page will be used.',
  }) : false,
  defineField({
    title: 'Open in new tab',
    name: 'targetBlank',
    type: 'boolean',
  }),
].filter(Boolean) as FieldDefinition[];

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  options: {
    collapsible: true,
    collapsed: true,
  },
  fields: linkFields(),
});
export const linkWithTitle = defineType({
  name: 'linkWithTitle',
  title: 'Link with title',
  type: 'object',
  options: {
    collapsible: true,
    collapsed: true,
  },
  fields: linkFields(true),
});