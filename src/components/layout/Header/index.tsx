import Link from 'next/link'
import ImmersionsLogo from '../../Logo/ImmersionsLogo'
import Navigation from '../Navigation'

type Props = {
  className?: string
}

export default function Header({ className = '' }: Props) {
  return (
    <div className={`${className} flex justify-between items-center`}>
      <Link href='/'>
        <ImmersionsLogo className='w-32 xs:w-52 sm:w-64 lg:w-72 fill-offwhite hover:fill-white transition-fill' />
      </Link>
      <Navigation />
    </div>
  )
}