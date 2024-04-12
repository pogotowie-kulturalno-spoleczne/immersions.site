import { resolveLinkTitle } from './helpers'

type Props = {
  link: Link | LinkWithTitle,
  title?: string | false
  children?: React.ReactNode | false
}

export const resolveTitle = (children: React.ReactNode | false, title: string | false, link: Link | LinkWithTitle): React.ReactNode | string => {
  if (children) {
    return children
  }
  if (title) {
    return title
  }
  return resolveLinkTitle(link)
}

export const LinkTitle = ({ children, link, title = false }: Props) => {
  return <>{resolveTitle(children, title, link)}</>
}
