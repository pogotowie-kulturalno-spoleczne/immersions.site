type Props = {
  className?: string
  children: React.ReactNode
}

export default function Section({ className, children }: Props) {
  return (
    <div className={`${className} max-w-8xl mx-auto px-14`}>
      {children}
    </div>
  )
}