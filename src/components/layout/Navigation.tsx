'use client'

import tt from '@/src/app/styling/TransparentText.module.scss'
import { useEffect, useState } from 'react'
import { client } from '@/studio/lib/client'
import { navigationQuery } from '@/studio/lib/queries'
import Link from 'next/link'
import { listPages } from '@/studio/structure'
import CrossIcon from '../Icons/CrossIcon'
import { defaultGutterClass } from '../constants'


type NavigationItem = {
  title: string
  href: string
  target: string
}

async function getNavigation(): Promise<NavigationItem[]> {
  const navigation = (await client.fetch(
    navigationQuery,
  )) as Navigation
  return resolveNavigationItems(navigation)
}

function resolveNavigationItems(navigation: Navigation): NavigationItem[] {
  const items: NavigationItem[] = []
  for (const item of navigation.menuItems) {
    const target = item.targetBlank ? '_blank' : '_self'
    switch (item.type) {
      case 'dynamicPage':
        items.push({
          title: item.title ?? item.dynamicPage?.title,
          href: `/${item.dynamicPage?.slug.current}`,
          target,
        })
        break
      case 'listPage':
        const listPageObject = listPages.find((listPage) => listPage.value === item.listPage) as StaticPage
        const pageObject = navigation[listPageObject?.type]
        items.push({
          title: item.title ?? pageObject?.title ?? listPageObject?.title,
          href: `/${item.listPage}`,
          target,
        })
        break
      case 'url':
        if (item?.url) {
          items.push({
            title: item.title,
            href: item.url,
            target,
          })
        }
        break
    }
  }
  return items
}

export default function Navigation() {
  const [navigation, setNavigation] = useState<NavigationItem[] | null>(null)
  useEffect(() => {
    getNavigation().then(setNavigation)
  }, [])
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  return (
    <>
      <button onClick={() => setMenuOpen(!menuOpen)} aria-label='Open menu' aria-expanded={menuOpen} className={`${tt['transparent-text']} font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl`}>
        Menu
      </button>
      {menuOpen && (
        <div className='fixed z-20 top-0 right-0 bottom-0 overflow-y-auto left-0 backdrop-blur-2xl'>
          <div className='flex flex-col gap-y-10 pt-10'>
            <div className={`max-w-8xl ${defaultGutterClass} flex flex-col`}>
              <button onClick={() => setMenuOpen(false)} aria-controls='menu-container' aria-label='Close menu' className={`${tt['transparent-text']} font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl ml-auto`}>
                <CrossIcon />
              </button>
            </div>
            {navigation && (
              <nav id='menu-container'>
                <ul className='flex flex-col gap-y-4 text-right'>
                  {navigation.map((menuItem, number) => (
                    <li key={number} className='border-t pt-4'>
                      <div className={`max-w-8xl ${defaultGutterClass}`}>
                        <Link href={menuItem.href} target={menuItem.target} className={`${tt['transparent-text']} hyphens-auto break-words font-euro-technic-extended uppercase font-bold text-3xl xs:text-4xl sm:text-5xl xl:text-6xl 2xl:text-7xl`}>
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