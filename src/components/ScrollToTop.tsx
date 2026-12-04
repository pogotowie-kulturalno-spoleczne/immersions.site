'use client'

import { useEffectNonInit } from '@/lib/useEffectNonInit'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export default function ScrollToTop() {
  const pathname = usePathname()
  const [hasNavigated, setHasNavigated] = useState<boolean>(false)
  useEffectNonInit(() => {
    if (!hasNavigated) {
      setHasNavigated(true)
      return
    }
    const element = document.querySelector('header')
    if (element) {
      (element as HTMLDivElement).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }
  }, [pathname])
  return <></>
}