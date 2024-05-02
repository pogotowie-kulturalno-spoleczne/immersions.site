import { useSearchParams } from 'next/navigation'
import { scrollIntoView } from '@/helpers'
import { useEffect } from 'react'

export default function ScrollToOpen() {
  const params = useSearchParams()
  const openItems = params.get('open')?.split(',')
  
  useEffect(() => {
    if (!params.has('scroll')) return
    if (openItems) {
      const element = document.getElementById(openItems[0])
      if (element) {
        scrollIntoView(element, 'center')
      }
    }
  }, [openItems, params])
  return <></>
}