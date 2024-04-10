type Props = {
  className?: string
  children: React.ReactNode
}

export default function Main({ className = '', children }: Props) {
  return (
    <main className={`${className} flex flex-col gap-y-64`} id='main-content'>
      {children}
    </main>
  )
}