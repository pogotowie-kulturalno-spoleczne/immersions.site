import { defaultTitle, titleDelimiter } from '@/constants'

export const buildTitle = (title: string): string => {
  if (title) {
    return `${title} ${titleDelimiter} ${defaultTitle}`
  }
  return defaultTitle
}