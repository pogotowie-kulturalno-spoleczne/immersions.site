'use client'

import { usePageStore } from '@/data/store'
import { useEffect, useRef } from 'react'

export default function Inner({ autoPlay }: { autoPlay: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const setAutoplayState = usePageStore((state) => state.setAutoplayState)
  
  const didAutoplay = () => setAutoplayState(true)
  const didNotAutoPlay = () => setAutoplayState(false)
  
  useEffect(() => {
    videoRef.current?.addEventListener('suspend', didNotAutoPlay)
    if (!videoRef?.current?.paused) {
      didAutoplay()
    }

    if (autoPlay && videoRef.current?.paused) {
      try {
          videoRef.current?.play()
          didAutoplay()
          console.log('playyy')
      } catch (error) {
        didNotAutoPlay()
        console.log('no playyy', error)
      }
    }


    return () => videoRef.current?.removeEventListener('suspend', didNotAutoPlay)
  }, [videoRef])
  return (
    <video
      ref={videoRef}
      id='video'
      itemType="http://schema.org/VideoObject"
      poster="/video/poster.jpg" 
      className="object-cover w-full min-h-full h-full"
      autoPlay={autoPlay}
      muted loop playsInline
    >
      <source src="/video/background.mp4" type="video/mp4" />
      <source src="/video/background.webm" type="video/webm" />
      <meta itemProp="description" content="Full screen video-background displaying abstract waves of colors in a cloud-like pattern" />
    </video>
  )
}