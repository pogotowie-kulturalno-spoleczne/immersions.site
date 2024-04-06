type Props = {
  className?: string
  children: React.ReactNode
}

export default function Main({ className = '', children }: Props) {
  return (
    <main className={`${className} flex flex-col gap-y-48`}>
      {children}
    </main>
  )
}