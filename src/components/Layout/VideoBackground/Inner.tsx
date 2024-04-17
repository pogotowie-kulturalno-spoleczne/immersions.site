'use client'

import { getVideoElement } from '@/components/Content/helpers'
import { usePageStore } from '@/data/store'
import { useEffect, useRef } from 'react'

export default function Inner({ autoPlay }: { autoPlay: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const setAutoplayState = usePageStore((state) => state.setAutoplayState)
  
  useEffect(() => {
    if (autoPlay && videoRef.current?.paused) {
      videoRef.current?.play()
        .then(() => {
          console.log('playing!')
          setAutoplayState(true)
        })
        .catch((error) => {
          // NotAllowedError
          console.log('video play error', error.name)
          setAutoplayState(false)
        })
    }
  }, [videoRef])
  return (
    <video
      ref={videoRef}
      id='video'
      itemType="http://schema.org/VideoObject"
      poster="/video/poster.jpg" 
      className="object-cover w-full min-h-full h-full"
      muted loop playsInline
    >
      <source src="/video/background.mp4" type="video/mp4" />
      <source src="/video/background.webm" type="video/webm" />
      <meta itemProp="description" content="Full screen video-background displaying abstract waves of colors in a cloud-like pattern" />
    </video>
  )
}