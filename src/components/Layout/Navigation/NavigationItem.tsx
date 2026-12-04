'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import tt from '@/app/styling/TransparentText.module.scss'
import { useRouter } from 'next/navigation'

type Props = {
  isTabable?: boolean,
  menuItem: ResolvedSanityNavigationItem,
  setAllOtherDisabled: (value: boolean) => void,
  allOtherDisabled: boolean,
  pathname: string
}

export default function NavigationItem({ isTabable = true, menuItem, setAllOtherDisabled, allOtherDisabled, pathname }: Props) {
  const router = useRouter()
  const [clicked, setClicked] = useState<boolean>(false)
  const isDisabled = allOtherDisabled && !clicked
  const isCurrent = useMemo(() => pathname === menuItem.relativeUrl || pathname.startsWith(`${menuItem.relativeUrl}/`), [pathname, menuItem.relativeUrl])
  const click = useCallback(() => {
    if (isCurrent) {
      router.refresh()
      document.getElementById('menu-container')?.dispatchEvent(new Event('close-menu'))
    }
    setClicked(true)
    setAllOtherDisabled(true)
  }, [setAllOtherDisabled, router, isCurrent])
  useEffect(() => setClicked(false), [pathname])
  return (
    <>
      <Link href={menuItem.href} onClick={() => click()} tabIndex={isTabable ? 0 : -1} target={menuItem.target} className={`${tt['transparent-text-inverse']} ${((isCurrent || clicked) && !isDisabled) ? tt['active-inverse'] : ''} hyphens-auto wrap-break-word font-euro-technic-extended uppercase text-3xl xs:text-4xl sm:text-5xl xl:text-6xl 2xl:text-7xl`}>
        {menuItem.title}
      </Link>
    </>
  )
}