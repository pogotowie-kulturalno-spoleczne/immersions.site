import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
  id?: string
  heightMargin?: number
  allowOverflow?: boolean
  open?: boolean
  className?: string
  children: React.ReactNode
}

export default function SlidedownContent({ id = '', heightMargin = 0, allowOverflow = false, open = false, className = '', children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldAnimate, setShouldAnimate] = useState<boolean>(false)
  const [containerHeight, setContainerHeight] = useState<number>(0)
  const measureContainerHeight = useCallback(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.scrollHeight)
    }
  }, [])
  useEffect(() => {
    measureContainerHeight()
    window.addEventListener('resize', measureContainerHeight)
    window.addEventListener('orientationchange', measureContainerHeight)
    screen.orientation.addEventListener('change', measureContainerHeight)
    return () => {
      window.removeEventListener('resize', measureContainerHeight)
      window.removeEventListener('orientationchange', measureContainerHeight)
      screen.orientation.removeEventListener('change', measureContainerHeight)
    }
  }, [children, measureContainerHeight])
  useEffect(() => {
    setTimeout(() => setShouldAnimate(true), 500)
  }, [])
  return (
    <div id={id} ref={containerRef} inert={!open} style={{ maxHeight: shouldAnimate ? (open ? `${containerHeight + heightMargin}px` : '0') : (open ? 'none' : '0')}} className={`${shouldAnimate ? (open ? 'opacity-100' : 'opacity-0') : ''} ${allowOverflow ? 'overflow-visible' : 'overflow-hidden'} ${shouldAnimate ? 'duration-300 transition-all' : ''} ${className}`}>
      {children}
    </div>
  )
}