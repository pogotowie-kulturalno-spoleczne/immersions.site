import { defineType } from 'sanity';
import { linkFields, resolveTitleByLinkType, linkPreviewObject } from './link';

export default defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'object',
  fields: linkFields(true),
  preview: {
    select: linkPreviewObject(true),
    prepare(link) {
      const byType = resolveTitleByLinkType(link as LinkWithTitle)
      if (byType) {
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
})