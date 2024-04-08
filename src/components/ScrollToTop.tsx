'use client'

import { useEffectNonInit } from '@/lib/useEffectNonInit'
import { usePathname } from 'next/navigation'

export default function ScrollToTop() {
  const pathname = usePathname()
  useEffectNonInit(() => {
    const element = document.querySelector('header')
    if (element) {
      (element as HTMLDivElement).scrollIntoView({ behavior: 'smooth' })
    }
  }, [pathname])
  return <></>
}