type Props = {
  className?: string
  children: React.ReactNode
}

export default function BorderBox({ className = '', children }: Props) {
  return (
    <div className={`${className} border border-offwhite rounded-full text-offwhite`}>
      {children}
    </div>
  )
}