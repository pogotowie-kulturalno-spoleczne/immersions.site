import { ionify } from './helpers'

const PageTitle = ({
  title,
  size = 1,
}: {
  title: string,
  size?: 1 | 2 | 3 | 4 | 5 | 6,
}) => {
  const Tag = `h${size}`  as keyof JSX.IntrinsicElements
  return (
    <Tag className={`font-euro-technic-extended uppercase text-offwhite font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl`}>
      {title}
    </Tag>
  )
}

export default PageTitle
