'use client'

import ScrollBelowFold from '@/components/ScrollBelowFold'
import FrontPageHeader from '@/components/Layout/Header/FrontPageHeader'
import HeaderTextWithSymbol from '@/components/Layout/Header/HeaderTextWithSymbol'
import Main from '@/components/Layout/Section/Main'
import NewsletterSignup from './NewsletterSignup'
import { resolveNavigationItems } from '@/components/Content/helpers'
import { usePageStore } from '@/data/store'
import { useEffect, useState } from 'react'
import Footer from '@/components/Layout/Footer'
import SocialMediaList from './SocialMediaList'
import Header from '@/components/Layout/Header'
import UpcomingEvent from './UpcomingEvent'
import TextSection from './TextSection'

type Props = {
  data: FrontPage
  shouldAutoPlay: boolean
}

export default function FrontPage({ data, shouldAutoPlay }: Props) {
  const navigation = resolveNavigationItems(data.settings.navigation)
  const [newsletterFormOpen, setNewsletterFormOpen] = useState<boolean>(false)
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(''), [setPageTitle])
  return (
    <>
      <FrontPageHeader>
        <div className='frontPageGrid-header pt-10 pointer-events-auto'>
          <Header navigation={navigation} />
        </div>
        <div className='frontPageGrid-content flex items-center justify-center'>
          <HeaderTextWithSymbol shouldAutoPlay={shouldAutoPlay} data={data} />
        </div>
        <div className={`frontPageGrid-aboveTheFold flex flex-col-reverse items-stretch sm:flex-col lg:flex-row ${data.page.newsletterSignupActive ? 'justify-between' : 'justify-center'}`}>
          {data.page.newsletterSignupActive ? (
            <>
              <div className='lg:w-[45%] hidden lg:flex'></div>
              <div className={`${newsletterFormOpen ? 'opacity-0 sm:opacity-100 max-h-0' : 'max-h-[8.5rem]'} transition-all lg:w-[10%] flex justify-center items-center`}>
                <ScrollBelowFold className={`${newsletterFormOpen ? '' : 'pointer-events-auto'} pt-6 pb-6 xs:pb-10 sm:py-0 px-8`} />
              </div>
              <NewsletterSignup 
                setOpen={setNewsletterFormOpen}
                privacyPolicyContent={data.page.newsletterSignupPrivacyPolicyText}
                className='pointer-events-auto lg:w-[45] flex-1 flex items-center justify-center sm:items-end sm:justify-end' 
              />
            </>
          ) : (
            <ScrollBelowFold />
          )}
        </div>
      </FrontPageHeader>

      <Main className='pointer-events-auto mt-64 mb-64 scroll-mt-64'>
        <TextSection page={data.page} />
        <UpcomingEvent event={data.upcomingEvent} />
        <SocialMediaList socialMediaLinks={data.page.socialMediaLinks} />
      </Main>
      <Footer data={data.settings} />
    </>
  )
}