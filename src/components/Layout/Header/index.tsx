'use client'
import { usePageStore } from '@/data/store'
import Navigation from '../Navigation'
import Link from 'next/link'
import ImmersionsLogoHover from '@/components/Logo/ImmersionsLogo/Hover'

type Props = {
  className?: string
  title?: string
  navigation: ResolvedSanityNavigationItems
}

export default function Header({ className = '', navigation, title }: Props) {
  const pageTitle = usePageStore((state) => state.pageTitle)
  const resolvedTitle = title ?? pageTitle
  return (
    <div className={`${className} flex justify-between items-center`}>
      <Link href='/' aria-label='Immersions – home' className={`${resolvedTitle ? 'mb-8' : ''}`}>
        <ImmersionsLogoHover className={`w-28 xxs:w-32 xs:w-52 sm:w-64 lg:w-72 fill-offwhite`} />
      </Link>
      <Navigation pageTitle={resolvedTitle} navigation={navigation} />
    </div>
  )
}