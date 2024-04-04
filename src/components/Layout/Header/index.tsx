import Link from 'next/link'
import ImmersionsLogo from '../../Logo/ImmersionsLogo'
import Navigation from '../Navigation'

type Props = {
  className?: string
  navigation: NavigationItem[]
}

export default async function Header({ className = '', navigation }: Props) {
  return (
    <div className={`${className} flex justify-between items-center`}>
      <Link href='/'>
        <ImmersionsLogo className='w-28 xxs:w-32 xs:w-52 sm:w-64 lg:w-72 fill-offwhite hover:fill-white transition-fill' />
      </Link>
      <Navigation navigation={navigation} />
    </div>
  )
}