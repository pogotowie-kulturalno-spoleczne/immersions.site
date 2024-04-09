'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import PageTitle from '@/components/Content/PageTitle'
import { useCallback, useEffect, useRef, useState } from 'react'

type Props = {
  pageTitle: string
}

export default function HeaderTitle({ pageTitle }: Props) {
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
  }, [pageTitle, measureContainerHeight])
  return (
    <div ref={containerRef} style={{ maxHeight: pageTitle ? `${containerHeight}px` : '0'}} className={`${pageTitle ? 'opacity-100': 'opacity-0'} sm:pr-[2px] overflow-hidden duration-300 ease-in-out transition-all`}>
      <PageTitle className={`${tt['transparent-text-plain-inverse']} text-base xs:text-2xl sm:text-3xl lg:text-4xl`}>
        {pageTitle}
      </PageTitle>
    </div>
  )
}