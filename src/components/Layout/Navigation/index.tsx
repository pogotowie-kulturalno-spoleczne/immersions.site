'use client'

import styles from './Navigation.module.scss'
import tt from '@/app/styling/TransparentText.module.scss'
import { useCallback, useEffect, useState } from 'react'
import CrossIcon from '../../Icons/CrossIcon'
import { defaultGutterClass } from '../../constants'
import { usePathname } from 'next/navigation'
import PlayIcon from '../../Icons/PlayIcon'
import PauseIcon from '../../Icons/PauseIcon'
import Cookies from 'js-cookie'
import NavigationItem from './NavigationItem'
import PageTitle from '@/components/Content/PageTitle'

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
        <div className={`${pageTitle ? 'max-h-12 opacity-100': 'max-h-0 opacity-0'} ${styles.pageTitleContainer} sm:pr-[2px]`}>
          <PageTitle className={`${tt['transparent-text-plain-inverse']} text-base xs:text-2xl sm:text-3xl lg:text-4xl`}>
            {pageTitle}
          </PageTitle>
        </div>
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
                  className={`flex flex-col items-center gap-y-4 ${tt['transparent-text-plain-inverse']} font-euro-technic-extended uppercase`}
                >
                  <p>Video control</p>
                  {isPlaying ? (
                    <PauseIcon className='text-offwhite w-16 h-16 mr-4' />
                  ) : (
                    <PlayIcon className='text-offwhite w-16 h-16' /> 
                  )}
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

