import { getTitleFromLink, resolveListPageObject, resolveListPageTitle } from '@/components/Content/helpers';
import { listPages } from '@/studio/structure/constants'
import { CustomValidatorResult, FieldDefinition, defineField, defineType } from 'sanity'

export const linkPreviewObject = (includeTitle: boolean = false) => {
  const fields: any = {
    type: 'type',
    dynamicPage: 'dynamicPage.title',
    listPage: 'listPage',
    listPageObject: 'listPageObject',
    url: 'url',
  };
  if (includeTitle) {
    fields.title = 'title';
  }
  return fields;
}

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
      list: Object.entries(listPages).map(([key, value]) => {
        return {
          title: value.title,
          value: key,
        }
      })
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

export const resolveTitleByLinkType = (link: Link|LinkWithTitle): any|undefined => {
  const title = getTitleFromLink(link)
  const { type, dynamicPage, url } = link
  switch (type) {
    case 'dynamicPage':
      return {
        title: title ?? dynamicPage,
        subtitle: 'Page',
      }
    case 'listPage':
      return {
        title: title ?? resolveListPageTitle(link),
        subtitle: 'List Page',
      }
    case 'url':
      return {
        title: title ?? url,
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
    select: linkPreviewObject(),
    prepare(link: Link) {
      const byType = resolveTitleByLinkType(link)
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
    select: linkPreviewObject(),
    prepare(link: Link) {
      const byType = resolveTitleByLinkType(link)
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
    select: linkPreviewObject(true),
    prepare(link: LinkWithTitle) {
      // TODO: Add title to the preview
      const byType = resolveTitleByLinkType(link)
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
    select: linkPreviewObject(true),
    prepare(link: LinkWithTitle) {
      // TODO: Add title to the preview
      /*if (title) {
        return { title }
      }*/
      const byType = resolveTitleByLinkType(link)
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
});

/*if (title) {
  return { title }
}
const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
if (byType) {
  return byType;
}
return { title: 'Unknown link type' }*/