'use client'

import PlayIcon from '../../Icons/PlayIcon'
import PauseIcon from '../../Icons/PauseIcon'
import { useCallback, useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { getVideoElement } from '@/components/Content/helpers'

type Props = {
  isTabable?: boolean
}

export default function VideoControl({ isTabable = true }: Props) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const playVideo = () => setIsPlaying(true)
  const pauseVideo = () => setIsPlaying(false)

  useEffect(() => {
    const video = getVideoElement()
    if (video) {
      video.addEventListener('play', playVideo)
      video.addEventListener('pause', pauseVideo)
      setIsPlaying(!video.paused)
    }
    return () => {
      video?.removeEventListener('play', playVideo)
      video?.removeEventListener('pause', pauseVideo)
    }
  }, [])

  const toggleVideo = useCallback(() => {
    const video = getVideoElement()
    if (video) {
      if (video.paused) {
        video.play()
        Cookies.set('shouldAutoPlay', 'true')
      } else {
        video.pause()
        Cookies.set('shouldAutoPlay', 'false')
      }
    }
  }, [])
  return (
    <button 
      onClick={() => toggleVideo()} 
      tabIndex={isTabable ? 0 : -1}
      aria-controls='video' 
      aria-label={`${isPlaying ? 'Pause video' : 'Play video'}`}
      className={`flex flex-row items-center gap-x-2 text-offwhite transition-opacity opacity-80 hover:opacity-100 p-4 font-inter uppercase`}
    >
      {isPlaying ? (
        <PauseIcon className='w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12' />
      ) : (
        <PlayIcon className='w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12' /> 
      )}
      <p className='text-left text-sm sm:text-base lg:text-xl uppercase'>Video<br />control</p>
    </button>
  )
}