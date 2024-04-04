import { defaultDescription, defaultTitle, titleDelimiter } from '@/src/constants'
import { Metadata } from 'next'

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

export const generateDefaultMetadata = (): Metadata => {
  return {
    title: `${defaultTitle} ${titleDelimiter} ${defaultDescription}`
  }
}

export const notFoundMetadata = (subjectName?: string): Metadata => {
  return {
    title: buildTitle(`Could not find ${subjectName ?? 'page'}`)
  }
}