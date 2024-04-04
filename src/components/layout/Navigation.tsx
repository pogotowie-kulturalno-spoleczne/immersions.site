'use client'

import tt from '@/src/app/styling/TransparentText.module.scss'
import { useEffect, useState } from 'react'
import { client } from '@/studio/lib/client'
import { navigationQuery } from '@/studio/lib/queries'
import Link from 'next/link'
import { listPages } from '@/studio/structure'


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
      <button onClick={() => setMenuOpen(!menuOpen)} className={tt['transparent-text'] + ' font-euro-technic-extended uppercase font-bold text-2xl xs:text-3xl sm:text-4xl xl:text-6xl 2xl:text-7xl'}>
        Menu
      </button>
      {menuOpen && (
        <div className='fixed z-20 top-0 right-0 bottom-0 left-0'>
          {navigation && (
            <ul>
              {navigation.map((menuItem, number) => (
                <li key={number}>
                  <Link href={menuItem.href} target={menuItem.target}>
                    {menuItem.title} 
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )
}