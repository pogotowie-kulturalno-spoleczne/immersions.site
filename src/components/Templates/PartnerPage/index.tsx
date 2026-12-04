'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect, useMemo } from 'react'
import PartnerItem from './PartnerItem'
import AdditionalContentItem from './AdditionalContentItem'
import ScrollToOpen from '@/components/ScrollToOpen'

export default function PartnerPage ({
  data,
}: {
  data: PartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Partners'), [data.page?.title, setPageTitle])
  const hasPartners = useMemo(() => data.page?.partners && data.page.partners.length > 0, [data.page?.partners])
  const hasAdditionalContent = useMemo(() => data.page?.additionalContent && data.page.additionalContent.length > 0, [data.page?.additionalContent])
  return (
    <>
      <ScrollToOpen />
      <Main className='mt-14 mb-20'>
        <h1 className='sr-only'>{data.page?.title ?? 'Partners'}</h1>
        <Section>
          <div className='mx-auto w-full max-w-3xl flex flex-col gap-y-12 text-offwhite'>
            {data.page?.content && <PortableTextSection content={data.page.content} />}
            {(hasPartners || hasAdditionalContent) && (
              <div className='flex flex-col'>
                {hasPartners && data.page.partners.map((partner, index) => <PartnerItem key={index} id={`partner-${partner._id}`} partner={partner} />)}
                {hasAdditionalContent && data.page?.additionalContent.map((additional, index) => <AdditionalContentItem key={index} item={additional}/>)}
              </div>
            )}
          </div>        
        </Section>
      </Main>
    </>
  )
}
