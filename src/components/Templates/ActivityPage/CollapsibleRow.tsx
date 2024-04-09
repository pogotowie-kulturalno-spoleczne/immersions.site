import PageTitle from '@/components/Content/PageTitle'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import slugify from 'slugify'

type Props = {
  id?: string|number
  title: string
  children: React.ReactNode
  initiallyOpen?: boolean
}

export default function CollapsibleRow({ id = '', title, children, initiallyOpen = false }: Props) {
  const [open, setOpen] = useState<boolean>(initiallyOpen)
  const heightMargin = 50;
  const containerRef = useRef<HTMLDivElement>(null)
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
  }, [title, children, measureContainerHeight])
  const identifier = useMemo(() => `${id}-${slugify(title, { lower: true })}`, [id, title])
  return (
    <>
      <div className='ml-10 sm:ml-16 h-[1px] border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <button className='flex flex-row gap-x-4' onClick={() => setOpen(!open)} aria-controls={identifier} aria-expanded={open}>
          <div className='w-6 sm:w-12'>
            <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
          </div>
          <PageTitle size={2} className='text-xl sm:text-3xl lg:text-4xl'>
            {title}
          </PageTitle>
        </button>
        <div id={identifier} ref={containerRef} style={{ maxHeight: open ? `${containerHeight + heightMargin}px` : '0'}} className={`${open ? 'opacity-100' : 'opacity-0'} overflow-hidden font-light transition-all pl-10 sm:pl-16 text-offwhite`}>
          <div className='mb-2'>{children}</div>
        </div>
      </div>
    </>
  )
}