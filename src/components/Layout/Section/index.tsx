import { defaultGutterClass } from '../../constants'

type Props = {
  className?: string
  children: React.ReactNode
}

export default function Section({ className = '', children }: Props) {
  return (
    <div className={`${className} w-full max-w-8xl mx-auto ${defaultGutterClass}`}>
      {children}
    </div>
  )
}