'use client'

import { usePageStore } from '@/data/store'
import { useEffect, useRef, useState } from 'react'

type Props = {
  shouldAutoPlay: boolean
}

export default function VideoBackground({ shouldAutoPlay }: Props) {
  const [autoPlay, setAutoPlay] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoBaseUrl = "https://cdn.mnmt.no/immersions";
  const setDidAutoplayState = usePageStore((state) => state.setDidAutoPlay)
  const setIsPlayingState = usePageStore((state) => state.setIsPlaying)
  const setIsPlayingStateCallback = () => setIsPlayingState(true)
  useEffect(() => {
    const video = videoRef?.current
    if (video) {
      video.addEventListener('play', setIsPlayingStateCallback)
    }
    if (shouldAutoPlay && video) {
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
  }, [videoRef?.current, shouldAutoPlay, setDidAutoplayState])
  return (
    <video
      id='video'
      ref={videoRef}
      itemType="http://schema.org/VideoObject"
      poster="/video/poster.jpg" 
      className="object-cover w-full min-h-full h-full"
      autoPlay={autoPlay}
      muted loop playsInline
    >
      <source src={`${videoBaseUrl}/video/background.mp4`} type="video/mp4" />
      <source src={`${videoBaseUrl}/video/background.webm`} type="video/webm" />
      <meta itemProp="description" content="Full screen video-background displaying abstract waves of colors in a cloud-like pattern" />
    </video>
  )
}