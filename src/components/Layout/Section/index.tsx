import { defaultGutterClass } from '../../constants'

type Props = {
  className?: string
  children: React.ReactNode
}

export default function Section({ className = '', children }: Props) {
  return (
    <section className={`${className} w-full max-w-7xl mx-auto ${defaultGutterClass}`}>
      {children}
    </section>
  )
}