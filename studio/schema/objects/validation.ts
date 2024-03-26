import { CustomValidatorResult, Slug } from 'sanity';

export const validateSlug = (slug: Slug): CustomValidatorResult => {
  const current = slug.current.replace(/^\/+|\/+$/g, '');
  switch (current) {
    case 'activities':
      return 'This slug is reserved for the activities page.';
    case 'recordings':
      return 'This slug is reserved for the recordings page.';
    case 'events':
      return 'This slug is reserved for the events page.';
  }
  return true;
}