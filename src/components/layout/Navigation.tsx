'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import { useState } from 'react'

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  return (
    <>
      <button onClick={() => setMenuOpen(!menuOpen)} className={tt['transparent-text'] + ' font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-7xl 2xl:text-8xl'}>
        Menu
      </button>
      {menuOpen && (
        <div className='fixed z-20 top-0 right-0 bottom-0 left-0'>
          MENU
        </div>
      )}
    </>
  )
}