'use client'

import { usePageStore } from '@/data/store'
import { useEffect, useRef, useState } from 'react'
import { mediaUrl, videoPosterUrl } from '@/constants'
import { shouldAutoPlay } from './helpers'

export default function VideoBackground() {
  const [autoPlay, setAutoPlay] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const setDidAutoplayState = usePageStore((state) => state.setDidAutoPlay)
  const setIsPlayingState = usePageStore((state) => state.setIsPlaying)
  const setIsPlayingStateCallback = () => setIsPlayingState(true)
  useEffect(() => {
    const video = videoRef?.current
    if (video) {
      video.addEventListener('play', setIsPlayingStateCallback)
    }
    if (shouldAutoPlay() && video) {
      if (video.paused) {
        video.play()
          .then(() => {
            setIsPlayingState(true)
            setAutoPlay(false)
            setDidAutoplayState(true)
          })
          .catch((error: any) => {
            setAutoPlay(true)
            setDidAutoplayState(false)
            video.load()
          })
      }
    }
    return () => {
      if (video) {
        video.removeEventListener('play', setIsPlayingStateCallback)
      }
    }
  }, [videoRef?.current, setDidAutoplayState])
  return (
    <video
      id='video'
      ref={videoRef}
      aria-hidden='true'
      poster={videoPosterUrl}
      className="object-cover w-full min-h-full h-full"
      autoPlay={autoPlay}
      muted loop playsInline
    >
      <source src={`${mediaUrl}/video/background.mp4`} type="video/mp4" />
      <source src={`${mediaUrl}/video/background.webm`} type="video/webm" />
    </video>
  )
}