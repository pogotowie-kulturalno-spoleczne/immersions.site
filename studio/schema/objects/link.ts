import { CustomValidatorResult, FieldDefinition, defineField, defineType } from 'sanity';
import { listPages } from '../../structure';

const linkFields = (includeTitle: boolean = false) => [
  includeTitle ? defineField({
    title: 'Title',
    name: 'title',
    type: 'string',
    description: 'If left empty, the URL/title of the page will be used.',
  }) : false,
  defineField({
    name: 'type',
    title: 'Type',
    type: 'string',
    initialValue: 'dynamicPage',
    options: {
      layout: 'radio',
      direction: 'horizontal',
      list: [
        { title: 'Dynamic Page', value: 'dynamicPage' },
        { title: 'List page', value: 'listPage' },
        { title: 'URL', value: 'external' },
      ],
    },
  }),
  defineField({
    name: 'dynamicPage',
    title: 'Page',
    type: 'reference',
    to: [{ type: 'page' }],
    hidden: ({ parent }) => parent?.type !== 'dynamicPage',
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (context?.parent?.type === 'dynamicPage' && !value) {
        return 'Page is required';
      }
      return true;
    }),
  }),
  defineField({
    name: 'listPage',
    title: 'Page',
    type: 'string',
    options: {
      list: listPages,
    },
    hidden: ({ parent }) => parent?.type !== 'listPage',
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (context?.parent?.type === 'listPage' && !value) {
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
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (context?.parent?.type === 'external' && !value) {
        return 'URL is required';
      }
      return true;
    }),
  }),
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
  preview: {
    select: {
      title: 'title',
    }
  }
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
  preview: {
    select: {
      title: 'title',
    }
  }
});