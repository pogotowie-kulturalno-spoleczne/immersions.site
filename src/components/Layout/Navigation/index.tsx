'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import { useEffect, useRef, useState } from 'react'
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
  const dialogRef = useRef<HTMLDialogElement>(null)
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

  // showModal() makes the page inert, handles Escape and returns focus to the opener on close
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (menuOpen && !dialog.open) {
      dialog.showModal()
      dialog.focus() // start Tab order at the top without drawing a focus ring on the first control
    }
    if (!menuOpen && dialog.open) dialog.close()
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
          aria-controls='site-menu'
          aria-haspopup='dialog'
          className={`${tt['transparent-text']} font-euro-technic-extended uppercase text-2xl xs:text-3xl sm:text-6xl lg:text-7xl`}
        >
          Menu
        </button>
        <HeaderTitle pageTitle={pageTitle} />
      </div>
      
      <dialog
        ref={dialogRef}
        id='site-menu'
        aria-label='Menu'
        tabIndex={-1}
        onClose={() => setMenuOpen(false)}
        className='fixed inset-0 m-0 p-0 border-0 w-auto h-auto max-w-none max-h-none min-h-screen bg-transparent text-inherit backdrop:bg-transparent overflow-y-auto outline-none transition-[all,display,overlay] transition-discrete duration-200 motion-reduce:transition-none -translate-y-full open:translate-y-0 open:backdrop-blur-2xl starting:open:-translate-y-full'
      >
        <div className='flex flex-col gap-y-10 pt-10'>
          <div className={`max-w-8xl ${defaultGutterClass} w-full mx-auto flex flex-col`}>
            <div className='flex flex-row gap-x-4 justify-between items-center'>
              <VideoControl />
              <div className='flex flex-1 grow'>
                <button onClick={() => setMenuOpen(false)} aria-controls='site-menu' aria-label='Close menu' className={`${tt['transparent-text']} font-euro-technic-extended uppercase pr-4 xs:pr-6 sm:pr-8 text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl ml-auto`}>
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
      </dialog>
    </>
  )
}

