import InnerLink from './InnerLink'

type Props = {
  children: React.ReactNode
  value: InlineLink
}

export default function InlineLink({ children, value }: Props) {
  const { alignCenter } = value
  return (
    <>
      {alignCenter ? (
        <span className='flex justify-center'>
          <InnerLink {...value}>
            {children}
          </InnerLink>
        </span>
      ) : (
        <InnerLink {...value}>
          {children}
        </InnerLink>
      )}
    </>
  )
}