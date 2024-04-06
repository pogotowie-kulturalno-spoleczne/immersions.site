import Link from 'next/link'
import { useCallback, useState } from 'react'
import tt from '@/app/styling/TransparentText.module.scss'

type Props = {
  menuItem: SanityNavigationItem,
  setAllOtherDisabled: (value: boolean) => void,
  allOtherDisabled: boolean,
  pathname: string
}

export default function NavigationItem({ menuItem, setAllOtherDisabled, allOtherDisabled, pathname }: Props) {
  const [clicked, setClicked] = useState<boolean>(false)
  const click = useCallback(() => {
    setClicked(true)
    setAllOtherDisabled(true)
  }, [setAllOtherDisabled])
  const isDisabled = allOtherDisabled && !clicked
  return (
    <>
      <Link href={menuItem.href} onClick={() => click()} target={menuItem.target} className={`${tt['transparent-text-inverse']} ${((pathname === menuItem.relativeUrl || clicked) && !isDisabled) ? tt['active-inverse'] : ''} hyphens-auto break-words font-euro-technic-extended uppercase font-bold text-3xl xs:text-4xl sm:text-5xl xl:text-6xl 2xl:text-7xl`}>
        {menuItem.title}
      </Link>
    </>
  )
}