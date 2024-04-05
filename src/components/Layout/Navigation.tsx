'use client'

import tt from '@/app/styling/TransparentText.module.scss'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import CrossIcon from '../Icons/CrossIcon'
import { defaultGutterClass } from '../constants'
import { usePathname } from 'next/navigation'

type Props = {
  navigation: NavigationItem[]
}

export default function Navigation({ navigation }: Props) {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const pathname = usePathname()
  useEffect(() => {
    setMenuOpen(false) // Close menu on navigation
  }, [pathname])
  return (
    <>
      <button onClick={() => setMenuOpen(!menuOpen)} aria-label='Open menu' aria-expanded={menuOpen} className={`${tt['transparent-text']} font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl`}>
        Menu
      </button>
      {menuOpen && (
        <div className='fixed z-20 top-0 right-0 bottom-0 overflow-y-auto left-0 backdrop-blur-2xl'>
          <div className='flex flex-col gap-y-10 pt-10'>
            <div className={`max-w-8xl ${defaultGutterClass} w-full mx-auto flex flex-col`}>
              <button onClick={() => setMenuOpen(false)} aria-controls='menu-container' aria-label='Close menu' className={`${tt['transparent-text']} font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl ml-auto`}>
                <CrossIcon />
              </button>
            </div>
            {navigation && (
              <nav id='menu-container'>
                <ul className='flex flex-col gap-y-4 text-right'>
                  {navigation.map((menuItem, number) => (
                    <li key={number} className='border-t pt-4'>
                      <div className={`max-w-8xl ${defaultGutterClass} mx-auto`}>
                        <Link href={menuItem.href} target={menuItem.target} className={`${tt['transparent-text']} ${pathname === menuItem.relativeUrl ? tt['active'] : ''} hyphens-auto break-words font-euro-technic-extended uppercase font-bold text-3xl xs:text-4xl sm:text-5xl xl:text-6xl 2xl:text-7xl`}>
                          {menuItem.title}
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      )}
    </>
  )
}