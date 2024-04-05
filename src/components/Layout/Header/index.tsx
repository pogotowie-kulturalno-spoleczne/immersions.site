import Navigation from '../Navigation'
import HeaderInner from './HeaderInner'

type Props = {
  className?: string
  navigation: NavigationItem[]
}

export default async function Header({ className = '', navigation }: Props) {
  return (
    <div className={`${className} flex justify-between items-center`}>
      <HeaderInner navigation={navigation} />
    </div>
  )
}