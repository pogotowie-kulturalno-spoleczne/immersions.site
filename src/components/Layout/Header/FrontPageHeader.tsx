import { defaultGutterClass } from '../../constants'

type Props = {
  children: React.ReactNode
}

export default function FrontPageHeader({ children }: Props) {
  return (
    <header className={`h-svh min-h-96 max-w-8xl mx-auto ${defaultGutterClass} flex flex-col frontPageGrid`}>
      {children}
    </header>
  )
}