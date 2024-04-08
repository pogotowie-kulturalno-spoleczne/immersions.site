'use client'

import ScrollBelowFold from '@/components/ScrollBelowFold'
import FrontPageHeader from '@/components/Layout/Header/FrontPageHeader'
import HeaderTextWithSymbol from '@/components/Layout/Header/HeaderTextWithSymbol'
import Main from '@/components/Layout/Section/Main'
import NewsletterSignup from './NewsletterSignup'
import { resolveNavigationItems } from '@/components/Content/helpers'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import Footer from '@/components/Layout/Footer'
import SocialMediaList from './SocialMediaList'
import Header from '@/components/Layout/Header'
import UpcomingEvent from './UpcomingEvent'
import TextSection from './TextSection'

export default function FrontPage({
  data,
}: {
  data: FrontPage
}) {
  const navigation = resolveNavigationItems(data.settings)
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(''), [setPageTitle])
  return (
    <>
      <FrontPageHeader>
        <div className='frontPageGrid-header pt-10 pointer-events-auto'>
          <Header navigation={navigation} />
        </div>
        <div className='frontPageGrid-content flex flex-col-reverse sm:flex-row items-center gap-y-16 sm:gap-y-32 gap-x-12 justify-center'>
          <HeaderTextWithSymbol data={data} />
        </div>
        <div className={`frontPageGrid-aboveTheFold flex flex-col lg:flex-row items-center ${data.page.newsletterSignupActive ? 'justify-between' : 'justify-center'}`}>
          {data.page.newsletterSignupActive ? (
            <>
              <div className='flex-1 hidden lg:flex'></div>
              <div className='flex-1 flex justify-center items-center'>
                <ScrollBelowFold className='px-8 pointer-events-auto' />
              </div>
              <NewsletterSignup 
                privacyPolicyLink={data.page.newsletterSignupPrivacyPolicyLink} 
                className='pointer-events-auto lg:flex-1 w-full xs:w-auto place-self-end py-6 sm:pb-12 lg:pt-0 lg:pb-12'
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