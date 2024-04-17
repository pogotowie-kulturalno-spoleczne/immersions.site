'use client'

import { usePageStore } from '@/data/store'
import { useEffect } from 'react'

type Props = {
  autoPlay: boolean
}

export default function AutoPlayControl({ autoPlay }: Props) {
  const setAutoplayState = usePageStore((state) => state.setAutoPlay)
  useEffect(() => {
    if (autoPlay) {
      const video = document.getElementById('video') as HTMLVideoElement
      if (video && video.paused) {
        video.play()
          .then(() => setAutoplayState(true))
          .catch((error) => setAutoplayState(false))
      }
    }
  }, [autoPlay, setAutoplayState])
  return <></>
}