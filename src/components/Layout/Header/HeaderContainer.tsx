import { defaultGutterClass } from '../../constants'

type Props = {
  children: React.ReactNode
}

export default function HeaderContainer({ children }: Props) {
  return (
    <header className={`max-w-8xl mx-auto pt-10 ${defaultGutterClass} flex flex-col`}>
      {children}
    </header>
  )
}