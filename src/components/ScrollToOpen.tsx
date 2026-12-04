import { scrollIntoView } from '@/helpers'
import { useEffect } from 'react'

// Reads window.location on mount; useSearchParams() would make the static page render client-side only
export default function ScrollToOpen() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const firstOpen = params.get('open')?.split(',')[0]
    if (!params.has('scroll') || !firstOpen) return
    const element = document.getElementById(firstOpen)
    if (element) {
      scrollIntoView(element, 'center')
    }
  }, [])
  return null
}
