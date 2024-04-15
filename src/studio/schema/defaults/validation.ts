import { listPages } from '@/studio/structure/constants'
import { CustomValidatorResult, Slug } from 'sanity'

export const validateSlug = (slug: Slug): CustomValidatorResult => {

  // Ensure slug has no leading or trailing slashes for consistency
  if (slug.current.startsWith('/')) {
    return 'Slug cannot start with a slash.'
  }
  if (slug.current.endsWith('/')) {
    return 'Slug cannot end with a slash.'
  }

  // Ensure slug is not reserved for a list page
  const current = slug.current.replace(/^\/+|\/+$/g, '')
  const reservedSlugs = Object.values(listPages).map((page: StaticListPage) => page.slug)

  for (const reservedSlug of reservedSlugs) {
    const regex = new RegExp(`^${reservedSlug}(|\/.*)$`)
    if (regex.test(current)) {
      return `This slug is reserved for the ${reservedSlug} page.`
    }
  }

  return true // Slug is valid
}