const PageTitle = ({
  title,
  children,
  size = 1,
  className = ''
}: {
  title?: string,
  children?: React.ReactNode,
  size?: 1 | 2 | 3 | 4 | 5 | 6,
  className?: string
}) => {
  const Tag = `h${size}`  as keyof JSX.IntrinsicElements
  return (
    <Tag className={`${className} font-euro-technic-extended uppercase text-offwhite`}>
      {title ?? children}
    </Tag>
  )
}

export default PageTitle
