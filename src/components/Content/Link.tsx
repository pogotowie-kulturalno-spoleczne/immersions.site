import NextLink from 'next/link'
import { resolveLinkHref } from './helpers'
import { LinkTitle } from './LinkTitle'

type Props = {
  link: Link | LinkWithTitle,
  isTabable?: boolean
  title?: string | false
  className?: string
  children?: React.ReactNode | false
}

export default function Link({ children = false, link, isTabable = true, className = '', title = false }: Props) {
  const { absolute } = resolveLinkHref(link)
  return (
    <>
      {link && (
        <NextLink tabIndex={isTabable ? 0 : -1} className={className} href={absolute} target={link?.targetBlank ? '_blank' : '_self'}>
          <LinkTitle link={link} title={title}>
            {children}
          </LinkTitle>
        </NextLink>
      )}
    </>
  )
}