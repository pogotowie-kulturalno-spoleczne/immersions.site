'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

export default function ScrollToTop() {
  const pathname = usePathname()
  useEffect(() => {
    const element = document.querySelector('header')
    if (element) {
      (element as HTMLDivElement).scrollIntoView({ behavior: 'smooth' })
    }
  }, [pathname])
  return <></>
}