type Props = {
  className?: string
  children: React.ReactNode
}

export default function Main({ className = '', children }: Props) {
  return (
    <main className={`${className} flex gap-x-12`}>
      {children}
    </main>
  )
}