type Props = {
  className?: string
  hover?: boolean
  children: React.ReactNode
}

export default function BorderBox({ className = '', hover = false, children }: Props) {
  return (
    <div className={`${className} ${hover ? 'hover:bg-offwhite hover:text-zinc-800' : ''} border border-offwhite rounded-full text-offwhite`}>
      {children}
    </div>
  )
}