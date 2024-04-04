'use client'

import AnimatedDots from '@/src/components/Icons/AnimatedDots'
import { scrollBelowFold } from '@/src/helpers'

export default function ScrollBelowFold() {
  return (
    <button type='button' onClick={scrollBelowFold}>
      <AnimatedDots />
    </button>
  )
}