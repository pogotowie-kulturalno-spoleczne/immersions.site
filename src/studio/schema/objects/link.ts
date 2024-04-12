import { listPages } from '@/studio/structure/constants'
import { CustomValidatorResult, FieldDefinition, defineField, defineType } from 'sanity'

const maybeSkipValidation = (context: any): boolean|undefined => {
  // Context based validation, not sure how to move this to the upper levels of the field hierarchy
  switch (context.document._type) {
    case 'recording':
      if (context.document.type !== 'imageWithLink') {
        return true;
      }
      break
  }
}

export const linkFields = (includeTitle: boolean = false, allowEmpty = false) => [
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
        { title: 'URL', value: 'url' },
      ],
    },
  }),
  defineField({
    name: 'dynamicPage',
    title: 'Page',
    type: 'reference',
    description: 'An internal page. Use the search field to find the page.',
    to: [{ type: 'page' }],
    hidden: ({ parent }) => parent?.type !== 'dynamicPage',
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (allowEmpty) {
        return true
      }
      if (maybeSkipValidation(context)) {
        return true
      }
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
    description: 'An internal page that lists items. Use the dropdown to select a page.',
    options: {
      list: listPages,
    },
    hidden: ({ parent }) => parent?.type !== 'listPage',
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (maybeSkipValidation(context)) {
        return true
      }
      if (context?.parent?.type === 'listPage' && !value) {
        return 'Page is required';
      }
      return true;
    }),
  }),
  defineField({
    name: 'url',
    title: 'URL',
    type: 'string',
    description: 'Can be both a internal (relative) or external URL.',
    hidden: ({ parent }) => parent?.type !== 'url',
    validation: Rule => Rule.custom((value: any, context: any): CustomValidatorResult => {
      if (maybeSkipValidation(context)) {
        return true
      }
      if (context?.parent?.type === 'url' && !value) {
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
].filter(Boolean) as FieldDefinition[]

export const resolveTitleByLinkType = ({ type, dynamicPage, listPage, url }: BaseLink): any|undefined => {
  switch (type) {
    case 'dynamicPage':
      return {
        title: dynamicPage,
        subtitle: 'Page',
      }
    case 'listPage':
      const title = listPages.find((page) => page.value === listPage)?.title
      return {
        title,
        subtitle: 'List Page',
      }
    case 'url':
      return {
        title: url,
        subtitle: 'URL',
      }
  }
}

export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  options: {
    collapsible: true,
  },
  fields: linkFields(),
  preview: {
    select: {
      type: 'type',
      dynamicPage: 'dynamicPage.title',
      listPage: 'listPage',
      url: 'url',
    },
    prepare({ type, dynamicPage, listPage, url }) {
      const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
});

export const optionalLink = defineType({
  name: 'optionalLink',
  title: 'Link',
  type: 'object',
  options: {
    collapsible: true,
  },
  fields: linkFields(false, true),
  preview: {
    select: {
      type: 'type',
      dynamicPage: 'dynamicPage.title',
      listPage: 'listPage',
      url: 'url',
    },
    prepare({ type, dynamicPage, listPage, url }) {
      const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
})

export const optionalLinkWithTitle = defineType({
  name: 'optionalLinkWithTitle',
  title: 'Link with title',
  type: 'object',
  options: {
    collapsible: true,
  },
  fields: linkFields(true, true),
  preview: {
    select: {
      title: 'title',
      type: 'type',
      dynamicPage: 'dynamicPage.title',
      listPage: 'listPage',
      url: 'url',
    },
    prepare({ title, type, dynamicPage, listPage, url }) {
      if (title) {
        return { title }
      }
      const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
})

export const linkWithTitle = defineType({
  name: 'linkWithTitle',
  title: 'Link with title',
  type: 'object',
  options: {
    collapsible: true,
  },
  fields: linkFields(true),
  preview: {
    select: {
      title: 'title',
      type: 'type',
      dynamicPage: 'dynamicPage.title',
      listPage: 'listPage',
      url: 'url',
    },
    prepare({ title, type, dynamicPage, listPage, url }) {
      if (title) {
        return { title }
      }
      const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
});