type Props = {
  title: string
  children: React.ReactNode
}

export default function FrontPageHeader({ title, children }: Props) {
  return (
    <header className='h-svh min-h-96 max-w-8xl mx-auto px-14 flex flex-col frontPageGrid'>
      {children}
    </header>
  )
}