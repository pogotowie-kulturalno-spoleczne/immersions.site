'use client'

import AnimatedDots from '@/components/Icons/AnimatedDots'
import { scrollBelowFold } from '@/helpers'

export default function ScrollBelowFold() {
  return (
    <button type='button' onClick={scrollBelowFold}>
      <AnimatedDots />
    </button>
  )
}