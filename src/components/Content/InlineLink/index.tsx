import InnerLink from './InnerLink'

type Props = {
  children: React.ReactNode
  value: InlineLink
}

export default function InlineLink({ children, value }: Props) {
  const { align } = value
  return (
    <>
      {(!align || align == 'left') ? (
        <InnerLink {...value}>
          {children}
        </InnerLink>
      ) : (
        <span className={`flex ${align === 'right' ? 'justify-end' : 'justify-center'}`}>
          <InnerLink {...value}>
            {children}
          </InnerLink>
        </span>
      )}
    </>
  )
}