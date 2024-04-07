import { defaultGutterClass } from '../../constants'

type Props = {
  children: React.ReactNode
  className?: string
}

export default function FrontPageHeader({ children, className = '' }: Props) {
  return (
    <header className={`${className} h-svh min-h-[34rem] max-w-8xl mx-auto ${defaultGutterClass} flex flex-col frontPageGrid`}>
      {children}
    </header>
  )
}