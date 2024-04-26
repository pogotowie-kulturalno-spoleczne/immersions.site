import Link from 'next/link'

type Props = {
  children: React.ReactNode
} & InlineLink

export default function InnerLink({ blank, href, buttonStyle, children }: Props) {
  return (
    <Link 
      href={href} 
      className={`${buttonStyle ? 'buttonStyle text-center no-underline border border-offwhite rounded-full text-offwhite inline-flex px-6 py-1 font-euro-technic-extended uppercase hover:bg-offwhite hover:text-zinc-800' : 'underline hover:no-underline'}`} 
      target={blank ? '_blank' : '_self'} 
      rel={blank ? 'noopener' : ''}
    >
      {children}
    </Link>
  )
}