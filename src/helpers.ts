import { defaultTitle, titleDelimiter } from '@/constants'

export const buildTitle = (title: string): string => {
  if (title) {
    return `${title} ${titleDelimiter} ${defaultTitle}`
  }
  return defaultTitle
}

export const scrollBelowFold = (e: React.MouseEvent<HTMLElement>) => {
  const element = (e.target as HTMLElement)?.closest('header')
  if (element?.nextSibling) {
    (element.nextSibling as HTMLDivElement).scrollIntoView({ behavior: 'smooth' })
  }
}