import NextLink from 'next/link'
import { resolveLinkHref, resolveLinkTitle } from './helpers'

type Props = {
  link: Link | LinkWithTitle,
  title?: string | false
  className?: string
  children?: React.ReactNode | false
}

const resolveTitle = (children: React.ReactNode | false, title: string | false, link: Link | LinkWithTitle): React.ReactNode | string => {
  if (children) {
    return children
  }
  if (title) {
    return title
  }
  return resolveLinkTitle(link)
}

export default function Link({ children = false, link, className = '', title = false }: Props) {
  const { absolute } = resolveLinkHref(link)
  return (
    <>
      {link && (
        <NextLink className={className} href={absolute} target={link?.targetBlank ? '_blank' : '_self'}>
          {resolveTitle(children, title, link)}
        </NextLink>
      )}
    </>
  )
}