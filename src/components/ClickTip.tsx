import { useEffect, useState } from 'react'

type Props = {
  text: string
  className?: string
  children: React.ReactNode
  isTabable?: boolean
}

export default function ClickTip({ text, className, children, isTabable = true }: Props) {
  const [showTip, setShowTip] = useState(false)
  useEffect(() => {
    if (showTip) {
      setTimeout(() => {
        setShowTip(false)
      }, 1500)
    }
  }, [showTip])
  return (
    <button type="button" aria-disabled="true" tabIndex={isTabable ? 0 : -1} className={`${className} group relative inline-block group overflow-hidden`} onClick={() => setShowTip(true)}>
      {children}
      <div className={`${showTip ? 'opacity-100' : ''} group-focus-visible:opacity-100 font-semibold absolute whitespace-nowrap group-hover:opacity-100 transition-opacity opacity-0 uppercase pointer-events-none text-zinc-800 font-inter rounded-full top-0 left-0 w-full h-full bg-offwhite flex justify-center items-center`}>
        {text}
      </div>
    </button>
  )
}