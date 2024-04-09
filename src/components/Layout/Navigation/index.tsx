'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import { useCallback, useEffect, useState } from 'react'
import CrossIcon from '../../Icons/CrossIcon'
import { defaultGutterClass } from '../../constants'
import { usePathname } from 'next/navigation'
import PlayIcon from '../../Icons/PlayIcon'
import PauseIcon from '../../Icons/PauseIcon'
import Cookies from 'js-cookie'
import NavigationItem from './NavigationItem'
import HeaderTitle from './HeaderTitle'

type Props = {
  navigation: SanityNavigationItem[]
  pageTitle: string
}

export default function Navigation({ navigation, pageTitle }: Props) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [allOtherDisabled, setAllOtherDisabled] = useState<boolean>(false)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  useEffect(() => {
    const video = document.querySelector('video')
    if (video) {
      video.addEventListener('play', () => setIsPlaying(true))
      video.addEventListener('pause', () => setIsPlaying(false))
      setIsPlaying(!video.paused)
    }
  }, [])

  useEffect(() => {
    setAllOtherDisabled(false)
    setMenuOpen(false) // Close menu on navigation
  }, [pathname])

  const toggleVideo = useCallback(() => {
    const video = document.querySelector('video')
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
    <>
      <div className={`${menuOpen ? 'opacity-0' : ''} transition-all text-right`}>
        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen} 
          className={`${tt['transparent-text']} font-euro-technic-extended uppercase text-2xl xs:text-3xl sm:text-6xl lg:text-7xl`}
        >
          Menu
        </button>
        <HeaderTitle pageTitle={pageTitle} />
      </div>
      
      <div className={`transition-all duration-200 z-20 ${menuOpen ? 'fixed overflow-y-auto backdrop-blur-2xl' : 'absolute -translate-y-full'} top-0 right-0 left-0 bottom-0 min-h-screen`}>
        <div className='flex flex-col gap-y-10 pt-10'>
          <div className={`max-w-8xl ${defaultGutterClass} w-full mx-auto flex flex-col`}>
          
            <div className='flex flex-row gap-x-4 justify-between items-center'>
              <div>
                <button 
                  onClick={() => toggleVideo()} 
                  aria-controls='video' 
                  aria-label={`${isPlaying ? 'Pause video' : 'Play video'}`}
                  className={`flex flex-row items-center gap-x-2 ${tt['transparent-text-plain-inverse']} p-4 font-inter uppercase`}
                >
                  {isPlaying ? (
                    <PauseIcon className='text-offwhite w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12' />
                  ) : (
                    <PlayIcon className='text-offwhite w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12' /> 
                  )}
                  <p className='text-left text-sm sm:text-base lg:text-xl text-offwhite uppercase'>Video<br />control</p>
                </button>
              </div>
              <div className='flex flex-1 grow'>
                <button onClick={() => setMenuOpen(false)} aria-controls='menu-container' aria-label='Close menu' className={`${tt['transparent-text']} font-euro-technic-extended uppercase pr-4 xs:pr-6 sm:pr-8 text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl ml-auto`}>
                  <CrossIcon />
                </button>
              </div>
            </div>
          </div>
          {navigation && (
            <nav id="menu-container" className={`${menuOpen ? 'open' : ''}`}>
              <ul className='flex flex-col gap-y-4 text-right'>
                {navigation.map((menuItem, number) => (
                  <li key={number} className='border-t pt-4'>
                    <div className={`max-w-8xl ${defaultGutterClass} mx-auto`}>
                      <NavigationItem menuItem={menuItem} setAllOtherDisabled={setAllOtherDisabled} allOtherDisabled={allOtherDisabled} pathname={pathname} />
                    </div>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </>
  )
}

