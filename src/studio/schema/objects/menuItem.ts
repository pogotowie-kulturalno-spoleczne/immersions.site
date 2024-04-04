import { defineType } from 'sanity';
import { linkFields, resolveTitleByLinkType } from './link';

export default defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'object',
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
      const byType = resolveTitleByLinkType({ type, dynamicPage, listPage, url })
      if (byType) {
        if (title) {
          byType.title = title;
        }
        return byType;
      }
      return { title: 'Unknown link type' }
    }
  }
})