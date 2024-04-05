import NextLink from 'next/link'
import { resolveLinkHref } from './helpers'

type Props = {
  link: Link | LinkWithTitle,
  title?: string | false
  className?: string
  children: React.ReactNode
}

export default function Link({ children, link, className = '', title = false }: Props) {
  const { relative, absolute } = resolveLinkHref(link)
  return (
    <>
      {link && (
        <NextLink className={className} href={absolute} target={link?.targetBlank ? '_blank' : '_self'}>
          {children ?? title ?? (link as LinkWithTitle)?.title}
        </NextLink>
      )}
    </>
  )
}