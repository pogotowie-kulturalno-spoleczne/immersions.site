'use client'

import ScrollBelowFold from '@/components/ScrollBelowFold'
import FrontPageHeader from '@/components/Layout/Header/FrontPageHeader'
import HeaderTextWithSymbol from '@/components/Layout/Header/HeaderTextWithSymbol'
import Main from '@/components/Layout/Section/Main'
import Section from '@/components/Layout/Section'
import NewsletterSignup from './NewsletterSignup'
import { resolveNavigationItems } from '@/components/Content/helpers'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import Footer from '@/components/Layout/Footer'
import SocialMediaList from './SocialMediaList'
import Header from '@/components/Layout/Header'
import UpcomingEvent from './UpcomingEvent'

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
        <div className={`frontPageGrid-aboveTheFold flex flex-col lg:flex-row items-center ${data.settings.newsletterSignupActive ? 'justify-between' : 'justify-center'}`}>
          {data.settings.newsletterSignupActive ? (
            <>
              <div className='flex-1 hidden lg:flex'></div>
              <div className='flex-1 flex justify-center items-center'>
                <ScrollBelowFold className='px-8 pointer-events-auto' />
              </div>
              <NewsletterSignup privacyPolicyLink={data.settings.newsletterSignupPrivacyPolicyLink} className='pointer-events-auto lg:flex-1 w-full xs:w-auto place-self-end py-6 sm:pb-12 lg:pt-0 lg:pb-12' />
            </>
          ) : (
            <ScrollBelowFold />
          )}
        </div>
      </FrontPageHeader>

      <Main className='pointer-events-auto mt-12 mb-36'>
        <Section>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eros quam, malesuada sit amet finibus ullamcorper, fringilla non elit. Cras volutpat eget ante in viverra. Maecenas luctus viverra tortor eu dapibus. Integer nec justo mollis enim suscipit ornare eu ut dui. Sed nec purus ultricies, bibendum leo finibus, tristique nulla. In nisl purus, gravida sit amet ex vitae, sagittis commodo lectus. Donec finibus lacus sed lectus dignissim, eu sagittis ante lacinia. Praesent vestibulum nisl ut sem pretium, sed sodales risus eleifend. Donec dictum pulvinar posuere. Morbi fermentum vulputate dapibus.</p>
          <p>Nullam quis aliquam turpis. Integer mollis dui sed massa luctus varius. Integer vulputate risus a nulla feugiat mollis. Nam sit amet ante purus. Vestibulum a tortor hendrerit, commodo odio id, efficitur tellus. Nulla sodales, quam vitae tincidunt mattis, mauris risus sodales nibh, tempor rhoncus arcu lorem et quam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi at commodo urna. Donec elit lectus, interdum eu sollicitudin id, pharetra sit amet neque. Sed euismod sollicitudin nibh sit amet varius. Nulla non odio vehicula, accumsan dui in, consectetur nibh. Fusce fringilla vel lorem a consequat.</p>
          <p>Ut aliquet nisl vehicula lacus vestibulum tristique. Maecenas feugiat augue eget nibh lacinia, in egestas ligula facilisis. Nunc convallis enim dolor, ut viverra lorem mattis vel. Etiam venenatis lacinia sem et commodo. Ut fringilla ultricies ante, non aliquet eros facilisis a. Praesent ultricies lectus at accumsan accumsan. Integer maximus augue quis velit ornare tempor. Nam tincidunt dolor eros, in aliquet massa vulputate quis. Vivamus at tortor in erat rutrum pellentesque id maximus elit. In sed metus convallis, interdum lectus ac, fermentum metus. Morbi viverra imperdiet vehicula. Nulla elementum efficitur nibh, eu gravida sem convallis sit amet.</p>
          <p>Donec vitae risus id mauris posuere iaculis. Sed in risus sed orci dignissim pulvinar eu non orci. Morbi vitae est at diam semper commodo. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse sed libero ante. Proin interdum tortor vel massa interdum rhoncus sit amet eu massa. Vivamus in neque et quam venenatis malesuada suscipit in purus. Ut condimentum ullamcorper nibh, eget laoreet eros tristique eget. Suspendisse porta ultricies dui at sollicitudin. Suspendisse suscipit nulla a egestas pellentesque. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eros quam, malesuada sit amet finibus ullamcorper, fringilla non elit. Cras volutpat eget ante in viverra. Maecenas luctus viverra tortor eu dapibus. Integer nec justo mollis enim suscipit ornare eu ut dui. Sed nec purus ultricies, bibendum leo finibus, tristique nulla. In nisl purus, gravida sit amet ex vitae, sagittis commodo lectus. Donec finibus lacus sed lectus dignissim, eu sagittis ante lacinia. Praesent vestibulum nisl ut sem pretium, sed sodales risus eleifend. Donec dictum pulvinar posuere. Morbi fermentum vulputate dapibus.</p>
          <p>Nullam quis aliquam turpis. Integer mollis dui sed massa luctus varius. Integer vulputate risus a nulla feugiat mollis. Nam sit amet ante purus. Vestibulum a tortor hendrerit, commodo odio id, efficitur tellus. Nulla sodales, quam vitae tincidunt mattis, mauris risus sodales nibh, tempor rhoncus arcu lorem et quam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi at commodo urna. Donec elit lectus, interdum eu sollicitudin id, pharetra sit amet neque. Sed euismod sollicitudin nibh sit amet varius. Nulla non odio vehicula, accumsan dui in, consectetur nibh. Fusce fringilla vel lorem a consequat.</p>
          <p>Ut aliquet nisl vehicula lacus vestibulum tristique. Maecenas feugiat augue eget nibh lacinia, in egestas ligula facilisis. Nunc convallis enim dolor, ut viverra lorem mattis vel. Etiam venenatis lacinia sem et commodo. Ut fringilla ultricies ante, non aliquet eros facilisis a. Praesent ultricies lectus at accumsan accumsan. Integer maximus augue quis velit ornare tempor. Nam tincidunt dolor eros, in aliquet massa vulputate quis. Vivamus at tortor in erat rutrum pellentesque id maximus elit. In sed metus convallis, interdum lectus ac, fermentum metus. Morbi viverra imperdiet vehicula. Nulla elementum efficitur nibh, eu gravida sem convallis sit amet.</p>
          <p>Donec vitae risus id mauris posuere iaculis. Sed in risus sed orci dignissim pulvinar eu non orci. Morbi vitae est at diam semper commodo. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse sed libero ante. Proin interdum tortor vel massa interdum rhoncus sit amet eu massa. Vivamus in neque et quam venenatis malesuada suscipit in purus. Ut condimentum ullamcorper nibh, eget laoreet eros tristique eget. Suspendisse porta ultricies dui at sollicitudin. Suspendisse suscipit nulla a egestas pellentesque. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eros quam, malesuada sit amet finibus ullamcorper, fringilla non elit. Cras volutpat eget ante in viverra. Maecenas luctus viverra tortor eu dapibus. Integer nec justo mollis enim suscipit ornare eu ut dui. Sed nec purus ultricies, bibendum leo finibus, tristique nulla. In nisl purus, gravida sit amet ex vitae, sagittis commodo lectus. Donec finibus lacus sed lectus dignissim, eu sagittis ante lacinia. Praesent vestibulum nisl ut sem pretium, sed sodales risus eleifend. Donec dictum pulvinar posuere. Morbi fermentum vulputate dapibus.</p>
          <p>Nullam quis aliquam turpis. Integer mollis dui sed massa luctus varius. Integer vulputate risus a nulla feugiat mollis. Nam sit amet ante purus. Vestibulum a tortor hendrerit, commodo odio id, efficitur tellus. Nulla sodales, quam vitae tincidunt mattis, mauris risus sodales nibh, tempor rhoncus arcu lorem et quam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi at commodo urna. Donec elit lectus, interdum eu sollicitudin id, pharetra sit amet neque. Sed euismod sollicitudin nibh sit amet varius. Nulla non odio vehicula, accumsan dui in, consectetur nibh. Fusce fringilla vel lorem a consequat.</p>
          <p>Ut aliquet nisl vehicula lacus vestibulum tristique. Maecenas feugiat augue eget nibh lacinia, in egestas ligula facilisis. Nunc convallis enim dolor, ut viverra lorem mattis vel. Etiam venenatis lacinia sem et commodo. Ut fringilla ultricies ante, non aliquet eros facilisis a. Praesent ultricies lectus at accumsan accumsan. Integer maximus augue quis velit ornare tempor. Nam tincidunt dolor eros, in aliquet massa vulputate quis. Vivamus at tortor in erat rutrum pellentesque id maximus elit. In sed metus convallis, interdum lectus ac, fermentum metus. Morbi viverra imperdiet vehicula. Nulla elementum efficitur nibh, eu gravida sem convallis sit amet.</p>
          <p>Donec vitae risus id mauris posuere iaculis. Sed in risus sed orci dignissim pulvinar eu non orci. Morbi vitae est at diam semper commodo. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse sed libero ante. Proin interdum tortor vel massa interdum rhoncus sit amet eu massa. Vivamus in neque et quam venenatis malesuada suscipit in purus. Ut condimentum ullamcorper nibh, eget laoreet eros tristique eget. Suspendisse porta ultricies dui at sollicitudin. Suspendisse suscipit nulla a egestas pellentesque. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
        </Section>

        <UpcomingEvent event={data.upcomingEvent} />

        <SocialMediaList socialMediaLinks={data.settings.socialMediaLinks} />

      </Main>
      <Footer />
    </>
  )
}