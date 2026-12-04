'use client'

import AnimatedDots from '@/components/Icons/AnimatedDots'
import { scrollBelowFold } from '@/helpers'

type Props = {
  className?: string
}

export default function ScrollBelowFold({ className = '' }: Props) {
  return (
    <button type='button' aria-label='Scroll to content' className={`${className}`} onClick={scrollBelowFold}>
      <AnimatedDots />
    </button>
  )
}