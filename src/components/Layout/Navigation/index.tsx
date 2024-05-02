'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import { useEffect, useState } from 'react'
import { defaultGutterClass } from '../../constants'
import { usePathname } from 'next/navigation'
import CrossIcon from '../../Icons/CrossIcon'
import NavigationItem from './NavigationItem'
import HeaderTitle from './HeaderTitle'
import VideoControl from './VideoControl'

type Props = {
  navigation: ResolvedSanityNavigationItems
  pageTitle: string
}

export default function Navigation({ navigation, pageTitle }: Props) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [allOtherDisabled, setAllOtherDisabled] = useState<boolean>(false)

  useEffect(() => {
    setAllOtherDisabled(false)
    setMenuOpen(false) // Close menu on navigation
  }, [pathname])
  
  useEffect(() => {
    const closeMenu = () => {
      setMenuOpen(false)
    }
    const item = document.getElementById('menu-container')
    item?.addEventListener('close-menu', closeMenu) // Close menu on navigation to current page
    return () => item?.removeEventListener('close-menu', closeMenu)
  }, [])

  useEffect(() => {
    const detectEscapeKey = (e: KeyboardEvent) => {
      if (menuOpen && e.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keyup', detectEscapeKey)
    return () => {
      window.removeEventListener('keyup', detectEscapeKey)
    }
  }, [menuOpen])

  return (
    <>
      <div className={`${menuOpen ? 'opacity-0' : ''} transition-all text-right`}>
        <button 
          onClick={() => {
            setMenuOpen(!menuOpen)
          }} 
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen} 
          className={`${tt['transparent-text']} font-euro-technic-extended uppercase text-2xl xs:text-3xl sm:text-6xl lg:text-7xl`}
        >
          Menu
        </button>
        <HeaderTitle pageTitle={pageTitle} />
      </div>
      
      <div className={`transition-all duration-200 z-20 ${menuOpen ? 'fixed overflow-y-auto backdrop-blur-2xl -translate-y-0' : 'absolute -translate-y-full'} top-0 right-0 left-0 bottom-0 min-h-screen`}>
        <div className='flex flex-col gap-y-10 pt-10'>
          <div className={`max-w-8xl ${defaultGutterClass} w-full mx-auto flex flex-col`}>
            <div className='flex flex-row gap-x-4 justify-between items-center'>
              <VideoControl isTabable={menuOpen} />
              <div className='flex flex-1 grow'>
                <button onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1} aria-controls='menu-container' aria-label='Close menu' className={`${tt['transparent-text']} font-euro-technic-extended uppercase pr-4 xs:pr-6 sm:pr-8 text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl ml-auto`}>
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
                      <NavigationItem isTabable={menuOpen} menuItem={menuItem} setAllOtherDisabled={setAllOtherDisabled} allOtherDisabled={allOtherDisabled} pathname={pathname} />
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

